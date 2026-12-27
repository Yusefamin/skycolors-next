"use client";

import { type Ref, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Content, Lang } from "@/content";
import type { SectionKey } from "@/lib/admin/sections";
import { withBase } from "@/lib/cx";
import type { FromPreview, ToPreview } from "./PreviewPage";

export type PreviewHandle = { go: (section: SectionKey, list?: string, item?: number) => void };
const WIDTH = { desktop: 1440, phone: 390 };

/** The site with the unsaved changes, scaled to fit the available space. */
export default function Preview({
  ref,
  content,
  onPick,
}: {
  ref: Ref<PreviewHandle>;
  content: Content;
  onPick: (section: SectionKey) => void;
}) {
  const [lang, setLang] = useState<Lang>("ar");
  const [device, setDevice] = useState<keyof typeof WIDTH>("desktop");
  const [ready, setReady] = useState(0);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const frame = useRef<HTMLIFrameElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const last = useRef<SectionKey | null>(null);
  const picked = useRef(onPick);
  picked.current = onPick;

  const send = (message: ToPreview) => frame.current?.contentWindow?.postMessage(message, window.location.origin);

  useImperativeHandle(ref, () => ({
    go(section, list, item) {
      last.current = section;
      send({ type: "go", section, list, item });
    },
  }));

  useEffect(() => {
    const onMessage = (event: MessageEvent<FromPreview>) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data.type === "ready") setReady((count) => count + 1);
      if (event.data.type === "picked") {
        last.current = event.data.section;
        picked.current(event.data.section);
      }
    };
    window.addEventListener("message", onMessage);
    const observer = new ResizeObserver(([entry]) => setBox({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(area.current!);
    return () => {
      window.removeEventListener("message", onMessage);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => send({ type: "show", content }), 120);
    return () => clearTimeout(timer);
  }, [content, ready]);

  useEffect(() => {
    if (window.innerWidth <= 800) setDevice("phone");
  }, []);

  // After switching language or size, return to the section being edited.
  useEffect(() => {
    if (!ready || !last.current) return;
    const timer = setTimeout(() => send({ type: "go", section: last.current! }), 500);
    return () => clearTimeout(timer);
  }, [ready, device]);

  const scale = Math.min(1, box.width / WIDTH[device]) || 1;
  return (
    <section className="preview" aria-label="Preview">
      <div className="preview-bar">
        <div className="toggle" role="group" aria-label="Preview language">
          <button type="button" aria-pressed={lang === "ar"} onClick={() => setLang("ar")}>
            Arabic
          </button>
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
            English
          </button>
        </div>
        <p>Click a part of the page to edit it.</p>
        <div className="toggle" role="group" aria-label="Preview size">
          <button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>
            Desktop
          </button>
          <button type="button" aria-pressed={device === "phone"} onClick={() => setDevice("phone")}>
            Phone
          </button>
        </div>
      </div>
      <div className="preview-area" ref={area}>
        <iframe
          ref={frame}
          key={lang}
          title="Website preview"
          src={withBase(lang === "ar" ? "/preview/" : "/en/preview/")}
          style={{
            width: WIDTH[device],
            height: box.height / scale,
            transform: `scale(${scale})`,
            left: Math.max(0, (box.width - WIDTH[device] * scale) / 2),
          }}
        />
      </div>
    </section>
  );
}
