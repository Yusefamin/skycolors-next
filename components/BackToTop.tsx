"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

/** Round button whose ring fills up with the scroll position. */
export default function BackToTop() {
  const path = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ring = path.current!;
    const length = ring.getTotalLength();
    ring.style.strokeDasharray = `${length} ${length}`;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ring.style.strokeDashoffset = String(length - (window.scrollY * length) / max);
      setActive(window.scrollY > 50);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      className={cx("progress-wrap", "btn-left-side", active && "active-progress")}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="progress-circle" width="100%" height="100%" viewBox="-1 -1 102 102">
        <path ref={path} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
      </svg>
    </button>
  );
}
