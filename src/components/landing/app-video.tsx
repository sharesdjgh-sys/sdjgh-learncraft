"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { LandingVideo } from "./landing-data";

/**
 * 실제 화면 녹화 영상. 화면에 보이고 active일 때만 처음부터 재생하고, 벗어나면 멈춥니다.
 * 움직임 줄이기 설정에서는 재생하지 않고 포스터(마지막 장면)만 보여 줍니다.
 */
export function AppVideo({
  video,
  active = true,
  className,
  style,
}: {
  video: LandingVideo;
  active?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const activeRef = useRef(active);
  const sync = useRef<() => void>(() => {});

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sync.current = () => {
      if (reduced) return;
      if (visible.current && activeRef.current) {
        if (element.paused) {
          element.currentTime = 0;
          void element.play().catch(() => {});
        }
      } else if (!element.paused) {
        element.pause();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        sync.current();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    activeRef.current = active;
    sync.current();
  }, [active]);

  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      width={video.width}
      height={video.height}
      muted
      loop
      playsInline
      preload="none"
      aria-label={video.description}
      className={cn("block h-auto w-full bg-white", className)}
      style={style}
    />
  );
}
