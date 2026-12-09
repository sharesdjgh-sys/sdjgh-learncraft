"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import styles from "./landing.module.css";

/**
 * 요소의 스크롤 진행도(0~1)를 매 프레임 한 번만 계산해 콜백으로 넘깁니다.
 * - pin: 요소 위쪽이 화면 위에 닿을 때 0, 요소 아래쪽이 화면 아래에 닿을 때 1 (고정 무대용)
 * - pass: 요소가 화면 아래로 들어올 때 0, 화면 위로 완전히 빠져나갈 때 1
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
  mode: "pin" | "pass" = "pin",
) {
  const callback = useRef(onProgress);
  useEffect(() => {
    callback.current = onProgress;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      let progress: number;
      if (mode === "pin") {
        const travel = rect.height - viewport;
        progress = travel > 0 ? -rect.top / travel : rect.top < 0 ? 1 : 0;
      } else {
        progress = (viewport - rect.top) / (viewport + rect.height);
      }
      callback.current(Math.min(1, Math.max(0, progress)));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref, mode]);
}

/** 화면에 들어오면 한 번 떠오르는 블록 */
export function Reveal({
  children,
  className,
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-shown={shown}
      className={cn(styles.reveal, className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Draw one marker stroke when the highlighted words are actually visible. */
export function TextMarkerSweep({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.dataset.sweep = "pending";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .6) return;
      element.dataset.sweep = "shown";
      observer.disconnect();
    }, { threshold: .6, rootMargin: "0px 0px -56px 0px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.sweep;
    };
  }, []);

  return <span ref={ref} className={styles.textMarkerSweep}>{children}</span>;
}

/** 페이지 맨 위 읽기 진행 막대 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      barRef.current?.style.setProperty("transform", `scaleX(${progress})`);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={barRef} className={styles.progressBar} aria-hidden="true" />;
}

/** 도착하면 공감 두 줄과 답변 두 줄을 한 번씩 보여주는 소개. */
export function ScrollIntroText({ lines }: { lines: Array<{ text: string; accent?: boolean }> }) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;
    // Keep server-rendered copy readable without JavaScript.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    section.dataset.reveal = "pending";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.dataset.reveal = "shown";
      observer.disconnect();
    }, { threshold: 0.35, rootMargin: "0px 0px -12% 0px" });
    observer.observe(text);
    return () => {
      observer.disconnect();
      delete section.dataset.reveal;
    };
  }, []);

  return (
    <section id="why-learncraft" ref={sectionRef} aria-labelledby="intro-title" className={styles.introSection}>
      <div className={styles.introContent}>
        <h2 id="intro-title" className={styles.introEyebrow}>우리에게 LearnCraft가 필요한 진짜 이유</h2>
        <p ref={textRef} className={styles.introText}>
          {lines.map(({ text, accent }, index) => (
            <span key={text} className={cn(styles.introLine, accent && styles.introAccent)}
              style={{ "--line-delay": index < 2 ? "0ms" : "1800ms" } as CSSProperties}>
              {text}{index < lines.length - 1 ? " " : null}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
