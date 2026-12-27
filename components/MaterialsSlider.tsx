"use client";

import { type PointerEvent, useRef, useState } from "react";
import { materials } from "@/content/materials";
import { asset, cx } from "@/lib/cx";

/** "Our raw materials" slider: horizontal, loops, swipe or dots. */
export default function MaterialsSlider({ id, className }: { id: string; className?: string }) {
  const [{ active, previous, direction }, setState] = useState({ active: 0, previous: -1, direction: 1 });
  const startX = useRef<number | null>(null);
  const count = materials.length;

  const go = (index: number, dir = index > active ? 1 : -1) => {
    if (index !== active) setState({ active: (index + count) % count, previous: active, direction: dir });
  };
  const onPointerUp = (event: PointerEvent) => {
    if (startX.current === null) return;
    const moved = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(moved) > 40) go((active + (moved < 0 ? 1 : count - 1)) % count, moved < 0 ? 1 : -1);
  };

  return (
    <div className={cx("elementor-element", `elementor-element-${id}`, "elementor-widget", "elementor-widget-smartslider", className)}>
      <div className="elementor-widget-container">
        <div className="materials" role="region" aria-label="Slider" data-direction={direction}>
          <div
            className="materials-track"
            onPointerDown={(event) => (startX.current = event.clientX)}
            onPointerUp={onPointerUp}
            onPointerLeave={() => (startX.current = null)}
          >
            {materials.map((item, i) => (
              <div
                key={item.title}
                className={cx("materials-slide", i === active && "is-active", i === previous && "is-previous")}
                aria-hidden={i !== active}
              >
                <div className="materials-row">
                  <div className="materials-col">
                    <div className="materials-title">{item.title}</div>
                    <div className="materials-text">{item.text}</div>
                  </div>
                  <div className="materials-col">
                    <img src={asset(item.image.src)} width={item.image.width} height={item.image.height} alt="" draggable={false} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="materials-dots">
            {materials.map((item, i) => (
              <button key={item.title} type="button" aria-label={item.title} aria-current={i === active} onClick={() => go(i)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
