"use client";

import { useEffect, useRef } from "react";

/** 데스크톱 전용 조준경 커서 + 우하단 좌표 리드아웃 */
export default function Scope() {
  const ring = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-scope");

    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      ring.current?.classList.toggle("locked", !!t?.closest("a, button, [data-lock]"));
    };
    const down = () => ring.current?.classList.add("fire");
    const up = () => ring.current?.classList.remove("fire");

    const tick = () => {
      // 살짝 늦게 따라오는 게 조준하는 느낌
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      if (ring.current) ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (readout.current) {
        const px = String(Math.round(x)).padStart(4, "0");
        const py = String(Math.round(y + scrollY)).padStart(5, "0");
        readout.current.textContent = `X ${px} · Y ${py}`;
      }
      raf = requestAnimationFrame(tick);
    };

    addEventListener("pointermove", move);
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    raf = requestAnimationFrame(tick);
    return () => {
      document.documentElement.classList.remove("has-scope");
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="scope" aria-hidden>
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="22" />
          <line x1="40" y1="2" x2="40" y2="26" />
          <line x1="40" y1="54" x2="40" y2="78" />
          <line x1="2" y1="40" x2="26" y2="40" />
          <line x1="54" y1="40" x2="78" y2="40" />
        </svg>
        <i />
      </div>
      <span ref={readout} className="readout" aria-hidden />
    </>
  );
}
