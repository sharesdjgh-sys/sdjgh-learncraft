"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./pencil-cursor.module.css";

type InkPoint = { x: number; y: number; time: number; start: boolean };
const INK_LIFETIME = 360;
const INK_LENGTH = 160;


// Editing, drawing and dragging tools need their native interaction feedback.
function usesNativeCursor(target: Element) {
  if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), video, audio, iframe, canvas, dialog[open], button:disabled, [aria-disabled="true"], [role="slider"], [data-native-cursor]')) return true;
  for (let element: Element | null = target; element; element = element.parentElement) {
    if (element instanceof HTMLElement || element instanceof SVGElement) {
      const cursor = element.style.cursor;
      if (cursor && !["auto", "default", "pointer"].includes(cursor)) return true;
    }
    if (Array.from(element.classList).some(name => /(?:^|:)cursor-(?:grab|grabbing|crosshair|move|text|vertical-text|not-allowed|wait|progress|zoom-in|zoom-out|(?:[a-z]+-)?resize)$/.test(name))) return true;
  }
  return false;
}

/** A mirrored logo pencil with a tapered color ribbon, inspired by the supplied reference. */
export function PencilCursor() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const canvas = trailRef.current;
    const surface = document.body;
    if (!cursor || !canvas || !surface) return;
    const context = canvas.getContext("2d");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points: InkPoint[] = [];
    let frame = 0;
    let x = 0;
    let y = 0;
    let mouseActive = false;
    let moved = false;
    const images = Array.from(cursor.querySelectorAll("img"));
    const clearInk = () => {
      points = [];
      context?.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(window.innerWidth * ratio);
      canvas.height = Math.ceil(window.innerHeight * ratio);
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);
      clearInk();
    };
    resize();
    const hide = () => {
      cursor.dataset.visible = "false";
      delete surface.dataset.pencilCursor;
      surface.classList.remove(styles.activeSurface);
      clearInk();
    };
    const draw = (now: number) => {
      frame = 0;
      const target = document.elementFromPoint(x, y);
      if (!mouseActive || !target || !surface.contains(target) ||
        !images.every(image => image.complete && image.naturalWidth > 0) ||
        usesNativeCursor(target)) {
        moved = false;
        hide();
        return;
      }
      // Mirroring the 40px image moves its tip from (29,33) to (11,33).
      cursor.style.transform = "translate3d(" + (x - 11) + "px, " + (y - 33) + "px, 0)";
      cursor.dataset.interactive = String(!!target.closest('a, button, summary, [role="button"]'));
      cursor.dataset.visible = "true";
      surface.dataset.pencilCursor = "active";
      surface.classList.add(styles.activeSurface);
      if (moved && !motion.matches && context) {
        const last = points.at(-1);
        const distance = last ? Math.hypot(x - last.x, y - last.y) : 0;
        if (!last || distance > 1) {
          points.push({ x, y, time: now, start: !last || now - last.time > INK_LIFETIME || distance > 180 });
          if (points.length > 48) points.shift();
        }
      }
      moved = false;
      points = points.filter(point => now - point.time < INK_LIFETIME);
      // A short filled ribbon tapers away from the pointer; no strokes accumulate.
      const strokeStart = points.findLastIndex(point => point.start);
      if (strokeStart > 0) points = points.slice(strokeStart);
      let length = 0;
      for (let i = points.length - 1; i > 0; i--) {
        length += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
        if (length > INK_LENGTH) { points = points.slice(i); break; }
      }
      if (context) {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        if (points.length > 2) {
          const first = points[0];
          const last = points[points.length - 1];
          let distanceFromHead = 0;
          const distances = new Array<number>(points.length).fill(0);
          for (let i = points.length - 2; i >= 0; i--) {
            distanceFromHead += Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
            distances[i] = distanceFromHead;
          }
          const edges = points.map((point, index) => {
            const before = points[Math.max(0, index - 1)];
            const after = points[Math.min(points.length - 1, index + 1)];
            const dx = after.x - before.x;
            const dy = after.y - before.y;
            const magnitude = Math.hypot(dx, dy) || 1;
            const remaining = Math.max(0, 1 - Math.max((now - point.time) / INK_LIFETIME, distances[index] / INK_LENGTH));
            const speed = Math.hypot(point.x - before.x, point.y - before.y) / Math.max(1, point.time - before.time);
            const radius = Math.max(2, 3.8 - speed * 0.45) * Math.pow(remaining, 0.8) * Math.min(1, index / 3);
            return { x: point.x, y: point.y, nx: -dy / magnitude * radius, ny: dx / magnitude * radius };
          });
          const outline = [
            ...edges.map(point => ({ x: point.x + point.nx, y: point.y + point.ny })),
            ...edges.toReversed().map(point => ({ x: point.x - point.nx, y: point.y - point.ny })),
          ];
          const color = context.createLinearGradient(first.x, first.y, last.x + 0.01, last.y + 0.01);
          color.addColorStop(0, "rgba(68, 140, 136, 0.08)");
          color.addColorStop(0.36, "rgba(97, 83, 201, 0.48)");
          color.addColorStop(0.72, "rgba(206, 120, 98, 0.68)");
          color.addColorStop(1, "rgba(208, 161, 81, 0.82)");
          context.fillStyle = color;
          context.globalAlpha = Math.pow(1 - (now - last.time) / INK_LIFETIME, 1.6);
          const end = outline[outline.length - 1];
          const start = outline[0];
          context.beginPath();
          context.moveTo((end.x + start.x) / 2, (end.y + start.y) / 2);
          for (let i = 0; i < outline.length; i++) {
            const point = outline[i];
            const next = outline[(i + 1) % outline.length];
            context.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
          }
          context.closePath();
          context.fill();
          context.globalAlpha = 1;
        }
      }
      if (points.length) frame = requestAnimationFrame(draw);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const move = (event: PointerEvent) => {
      mouseActive = event.pointerType === "mouse";
      x = event.clientX;
      y = event.clientY;
      moved = event.type === "pointermove";
      if (mouseActive) schedule(); else hide();
    };
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) { mouseActive = false; hide(); }
    };
    const blur = () => { mouseActive = false; hide(); };
    const scroll = () => { clearInk(); schedule(); };
    const motionChange = () => { clearInk(); schedule(); };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", move, { passive: true });
    document.addEventListener("pointerover", move, { passive: true });
    document.addEventListener("focusin", blur);
    document.addEventListener("pointerout", leave, { passive: true });
    document.addEventListener("scroll", scroll, { passive: true, capture: true });
    window.addEventListener("blur", blur);
    window.addEventListener("resize", resize);
    motion.addEventListener("change", motionChange);
    images.forEach(image => image.addEventListener("load", schedule));
    return () => {
      cancelAnimationFrame(frame);
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", move);
      document.removeEventListener("pointerover", move);
      document.removeEventListener("focusin", blur);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("scroll", scroll, true);
      window.removeEventListener("blur", blur);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", motionChange);
      images.forEach(image => image.removeEventListener("load", schedule));
    };
  }, [pathname]);

  return (
    <>
      <canvas ref={trailRef} className={styles.pencilTrail} aria-hidden="true" />
      <div ref={cursorRef} className={styles.pencilCursor} aria-hidden="true" data-visible="false">
        {/* Native-size local cursor assets must remain unoptimized. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cursors/learncraft-pencil.png" width="40" height="40" alt="" draggable={false} />
        <svg className={styles.pencilSparkle} viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M12 2L14.7 9.3L22 12L14.7 14.7L12 22L9.3 14.7L2 12L9.3 9.3Z" fill="#FFD45B" stroke="#FFF7DB" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
}
