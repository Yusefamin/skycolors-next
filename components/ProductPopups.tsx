"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { popups } from "@/content/popups";
import type { Lang } from "@/content/site";
import { asset, cx } from "@/lib/cx";

/** Listens for clicks on any element with `data-popup="<id>"` and shows its gallery. */
export default function ProductPopups({ lang }: { lang: Lang }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const popup = popups.find((item) => item.id === openId);

  const close = useCallback(() => {
    setVisible(false);
    setTimeout(() => setOpenId(null), 350);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as HTMLElement).closest<HTMLElement>("[data-popup]");
      if (trigger) setOpenId(trigger.dataset.popup!);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!openId) return;
    const root = document.documentElement;
    root.classList.add("pum-open", "pum-open-overlay");
    const frame = requestAnimationFrame(() => setVisible(true));
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("pum-open", "pum-open-overlay");
    };
  }, [openId]);

  if (!popup) return null;
  return (
    <div
      className={cx("pum", "pum-overlay", "pum-theme-815", visible && "is-visible")}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
    >
      <div className="pum-container pum-responsive pum-responsive-medium">
        <div className="pum-title" id="popup-title">
          {popup.title[lang]}
        </div>
        <div className="pum-content">
          <p>{popup.text}</p>
          <div className="gallery gallery-columns-3 gallery-size-medium">
            {popup.images.map((image) => (
              <figure key={image.src} className="gallery-item">
                <div className={cx("gallery-icon", image.height > image.width ? "portrait" : "landscape")}>
                  <img src={asset(image.src)} width={image.width} height={image.height} alt="" />
                </div>
              </figure>
            ))}
          </div>
        </div>
        <button ref={closeButton} type="button" className="pum-close" aria-label="Close" onClick={close}>
          X
        </button>
      </div>
    </div>
  );
}
