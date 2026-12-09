"use client";

import { useEffect } from "react";

/** Let a deliberate wheel gesture leave a settled snap point, even on a small wheel tick. */
export function LandingScrollSnap() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-landing-page]");
    if (!page) return;
    const enabled = window.matchMedia("(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)");
    let impulse = 0;
    let previousWheel = 0;
    let flight: { top: number; started: number } | null = null;

    function wheel(event: WheelEvent) {
      if (!enabled.matches || event.ctrlKey || event.defaultPrevented) return;
      const target = event.target;
      if (!(target instanceof Element) || target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), dialog, [role="dialog"]')) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const inHorizontalStory = !!target.closest("[data-horizontal-story]");
      if ((horizontal || event.shiftKey) && !inHorizontalStory) return;
      const delta = horizontal ? event.deltaX : event.deltaY;
      if (delta === 0) return;
      // Nested scrollers (menus, galleries, editors) own their wheel gestures.
      for (let node: Element | null = target; node && node !== page; node = node.parentElement) {
        if (node.scrollHeight > node.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return;
      }

      const now = performance.now();
      const quiet = now - previousWheel;
      previousWheel = now;
      if (flight) {
        const moving = Math.abs(window.scrollY - flight.top) > 3;
        if (now - flight.started < 1800 && (moving || quiet < 160 || now - flight.started < 600)) {
          event.preventDefault();
          return;
        }
        flight = null;
      }

      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const points = Array.from(page!.querySelectorAll<HTMLElement>("main > section, [data-snap-point], #how-it-works article, footer"))
        .filter(node => node.getClientRects().length && getComputedStyle(node).scrollSnapAlign !== "none")
        .map(node => {
          const rect = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          const margin = parseFloat(style.scrollMarginTop) || 0;
          const top = style.scrollSnapAlign === "end" ? rect.bottom + y - window.innerHeight : rect.top + y - margin;
          return { node, top: Math.max(0, Math.min(max, top)), height: rect.height, margin };
        }).sort((a, b) => a.top - b.top);
      const index = points.findIndex(point => Math.abs(point.top - y) < 6);
      if (index < 0) { impulse = 0; return; }
      const direction = Math.sign(delta);
      const current = points[index];
      // Oversized sections remain freely readable until their lower boundary.
      if (direction > 0 && current.height > window.innerHeight - current.margin + 24 &&
        !points.some(point => point !== current && current.node.contains(point.node))) {
        impulse = 0;
        return;
      }
      const next = direction > 0
        ? points.find(point => point.top > y + 6)
        : points.findLast(point => point.top < y - 6);
      if (!next) return;

      event.preventDefault();
      if (quiet > 180 || Math.sign(impulse) !== direction) impulse = 0;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      impulse += delta * unit;
      if (Math.abs(impulse) < 70) return;
      impulse = 0;
      flight = { top: next.top, started: now };
      window.scrollTo({ top: next.top, behavior: "smooth" });
    }

    page.addEventListener("wheel", wheel, { passive: false });
    return () => page.removeEventListener("wheel", wheel);
  }, []);

  return null;
}
