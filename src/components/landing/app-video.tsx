"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LandingVideo } from "./landing-data";
import styles from "./landing.module.css";

/** Visible, active recordings autoplay; playback controls are opt-in. */
export function AppVideo({ video, active = true, showControls = false, className, style, onEnded }: {
  video: LandingVideo; active?: boolean; showControls?: boolean; className?: string; style?: CSSProperties;
  onEnded?: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const activeRef = useRef(active);
  const userPaused = useRef(false);
  const explicitPlay = useRef(false);
  const sync = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    sync.current = () => {
      const shouldPlay = visible.current && activeRef.current && !document.hidden &&
        !userPaused.current && (!reduced.matches || explicitPlay.current);
      if (shouldPlay) {
        if (element.paused) void element.play().catch(() => {});
      } else {
        element.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      sync.current();
    }, { threshold: [0, 0.2] });
    const motionChanged = () => {
      explicitPlay.current = false;
      sync.current();
    };
    observer.observe(element);
    reduced.addEventListener("change", motionChanged);
    document.addEventListener("visibilitychange", sync.current);
    const onVisibility = sync.current;
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", motionChanged);
      document.removeEventListener("visibilitychange", onVisibility);
      element.pause();
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
    if (active && ref.current && !userPaused.current) ref.current.currentTime = 0;
    sync.current();
  }, [active]);

  function togglePlayback() {
    const element = ref.current;
    if (!element) return;
    if (element.paused) {
      userPaused.current = false;
      explicitPlay.current = true;
      void element.play().catch(() => {});
    } else {
      userPaused.current = true;
      element.pause();
    }
  }

  return (
    <div className={cn(styles.videoShell, className)} style={style}>
      <video ref={ref} src={video.src} poster={video.poster} width={video.width} height={video.height}
        muted loop={!onEnded} playsInline preload="none" aria-label={video.description}
        onEnded={onEnded}
        className={styles.videoElement}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      {failed ? <p className={styles.videoFallback}>화면 이미지로 확인해 주세요.</p> : showControls && (
        <button type="button" onClick={togglePlayback} className={styles.videoControl}
          aria-label={playing ? "소개 영상 일시정지" : "소개 영상 재생"}>
          {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          <span>{playing ? "일시정지" : "재생"}</span>
        </button>
      )}
    </div>
  );
}
