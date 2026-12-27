"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo, SiteContent } from "@/content";
import { asset, cx } from "@/lib/cx";

/** Gallery thumbnails fit in 300 x 300 pixels. */
function thumbnail({ width, height }: Photo) {
  const scale = Math.min(300 / width, 300 / height, 1);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

/** Listens for clicks on any element with `data-popup="<box number>"` and shows its gallery. */
export default function ProductPopups({ boxes }: { boxes: SiteContent["products"]["boxes"] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const popup = openId === null ? undefined : boxes[Number(openId)];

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
    if (openId === null) return;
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
          {popup.popupTitle}
        </div>
        <div className="pum-content">
          <p>{popup.popupText}</p>
          <div className="gallery gallery-columns-3 gallery-size-medium">
            {popup.photos.map((image, i) => (
              <figure key={i} className="gallery-item">
                <div className={cx("gallery-icon", image.height > image.width ? "portrait" : "landscape")}>
                  <img src={asset(image.src)} {...thumbnail(image)} alt="" />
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
