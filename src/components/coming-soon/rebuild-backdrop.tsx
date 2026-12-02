"use client";

import { useEffect, useRef } from "react";

import styles from "./rebuild-backdrop.module.css";

export function RebuildBackdrop() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let targetX = 50;
    let targetY = 46;
    let currentX = targetX;
    let currentY = targetY;

    const applyPointerPosition = () => {
      currentX += (targetX - currentX) * 0.11;
      currentY += (targetY - currentY) * 0.11;
      layer.style.setProperty("--tjfit-pointer-x", `${currentX}%`);
      layer.style.setProperty("--tjfit-pointer-y", `${currentY}%`);

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        frame = window.requestAnimationFrame(applyPointerPosition);
        return;
      }

      currentX = targetX;
      currentY = targetY;
      frame = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = Math.round((event.clientX / window.innerWidth) * 100);
      targetY = Math.round((event.clientY / window.innerHeight) * 100);
      if (!frame) frame = window.requestAnimationFrame(applyPointerPosition);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={layerRef} aria-hidden className={`${styles.backdrop} pointer-events-none absolute inset-0 overflow-hidden`} />;
}
