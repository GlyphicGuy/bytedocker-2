"use client";

import { useEffect, useRef } from "react";

/**
 * A large blurred radial-gradient div that follows the cursor.
 * - pointer-events: none  → never blocks clicks
 * - z-index: 1            → above the WebGL canvas, below hero content
 * - Works with both mouse and touch
 */
export default function HeroMouseSpotlight() {
  const divRef = useRef<HTMLDivElement>(null);
  const mouseActive = useRef(false);    // true once the cursor has entered
  const scrollOpacity = useRef(1);      // 0-1 based on hero section position

  useEffect(() => {
    const el = divRef.current;
    if (!el) return;

    let rafId: number;

    // Lerp targets for smooth follow
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const loop = () => {
      currentX = lerp(currentX, targetX, 0.085);
      currentY = lerp(currentY, targetY, 0.085);

      // Position the centre of the div at the cursor
      el.style.transform = `translate(${currentX - el.offsetWidth / 2}px, ${currentY - el.offsetHeight / 2}px)`;

      // Combined opacity: only visible when mouse is active AND hero is in view
      el.style.opacity = String(mouseActive.current ? scrollOpacity.current : 0);

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const onMouseMove = (e: MouseEvent) => {
      mouseActive.current = true;
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      mouseActive.current = true;
      targetX = t.clientX;
      targetY = t.clientY;
    };

    const onMouseLeave = () => {
      mouseActive.current = false;
    };

    // ── Scroll fade: mirrors the WebGL canvas ─────────────────────────────
    const FADE_PX = 250;
    const onScroll = () => {
      const heroEl = document.getElementById("hero-section");
      if (!heroEl) return;
      const bottom = heroEl.getBoundingClientRect().bottom;
      scrollOpacity.current = Math.max(0, Math.min(1, bottom / FADE_PX));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={divRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.06) 35%, transparent 70%)",
        filter: "blur(40px)",
        pointerEvents: "none",
        zIndex: 1,             // above WebGL canvas, below content
        opacity: 0,
        willChange: "transform, opacity",
      }}
    />
  );
}
