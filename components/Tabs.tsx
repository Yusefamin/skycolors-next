"use client";

import { Children, type CSSProperties, type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";
import { cx } from "@/lib/cx";

/** Tabs on desktop, accordion below 768px (the layout switch is done in CSS). */
export default function Tabs({
  id,
  className,
  titles,
  children,
}: {
  id: string;
  className?: string;
  titles: string[];
  children: ReactNode;
}) {
  const [chosen, setActive] = useState(0);
  const active = Math.min(chosen, titles.length - 1);
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
    const step = event.key === "ArrowRight" ? rtl : event.key === "ArrowLeft" ? -rtl : 0;
    if (!step) return;
    const next = (active + step + titles.length) % titles.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className={cx("elementor-element", `elementor-element-${id}`, "elementor-widget", "elementor-widget-n-tabs", className)}>
      <div className="elementor-widget-container">
        <div className="e-n-tabs e-activated" data-touch-mode="false">
          <div className="e-n-tabs-heading" role="tablist" onKeyDown={onKeyDown}>
            {titles.map((title, i) => (
              <button
                key={i}
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-controls={`${uid}-panel-${i}`}
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                className="e-n-tab-title"
                style={{ "--n-tabs-title-order": i + 1 } as CSSProperties}
                onClick={() => setActive(i)}
              >
                <span className="e-n-tab-title-text">{title}</span>
              </button>
            ))}
          </div>
          <div className="e-n-tabs-content">
            {Children.map(children, (panel, i) => (
              <div
                role="tabpanel"
                id={`${uid}-panel-${i}`}
                aria-labelledby={`${uid}-tab-${i}`}
                className={cx("tab-panel", active === i && "is-active")}
                style={{ "--n-tabs-title-order": i + 1 } as CSSProperties}
              >
                {panel}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
