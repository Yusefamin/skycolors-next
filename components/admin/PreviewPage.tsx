"use client";

import { useEffect, useState } from "react";
import Site from "@/components/Site";
import { type Content, type Lang, localize } from "@/content";
import { SECTIONS, type SectionKey } from "@/lib/admin/sections";

export type ToPreview = { type: "show"; content: Content } | { type: "go"; section: SectionKey; list?: string; item?: number };
export type FromPreview = { type: "ready" } | { type: "picked"; section: SectionKey };

/** The real site, drawn from the admin panel's unsaved content. Runs inside the panel's preview frame. */
export default function PreviewPage({ lang }: { lang: Lang }) {
  const [content, setContent] = useState<Content | null>(null);
  const [alone, setAlone] = useState(false);

  useEffect(() => {
    if (window.parent === window) return setAlone(true);
    const send = (message: FromPreview) => window.parent.postMessage(message, window.location.origin);
    const onMessage = (event: MessageEvent<ToPreview>) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data.type === "show") setContent(event.data.content);
      if (event.data.type === "go") {
        const { section: key, list, item = 0 } = event.data;
        const section = SECTIONS.find((s) => s.key === key)!;
        const field = section.fields.find((f) => f.name === list);
        const openers = field?.kind === "list" && field.opener ? [...document.querySelectorAll<HTMLElement>(field.opener)] : [];
        openers[Math.min(item, openers.length - 1)]?.click();
        document.querySelector(section.target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    // Links stay inside the preview. A click selects the section it belongs to.
    const onClick = (event: MouseEvent) => {
      const element = event.target as HTMLElement;
      if (element.closest("a")) event.preventDefault();
      const section = [...SECTIONS].reverse().find((s) => element.closest(s.target));
      if (section && event.isTrusted) send({ type: "picked", section: section.key });
    };
    window.addEventListener("message", onMessage);
    document.addEventListener("click", onClick, true);
    send({ type: "ready" });
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (alone) return <p style={{ padding: 40, textAlign: "center" }}>This page only works inside the admin panel.</p>;
  return (
    <>
      <style>{".elementor-invisible{visibility:visible}.whatsapp,.progress-wrap{pointer-events:none}"}</style>
      {content && <Site lang={lang} content={localize(content, lang)} />}
    </>
  );
}
