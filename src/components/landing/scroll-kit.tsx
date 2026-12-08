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

/** 스크롤에 맞춰 한 단어씩 불이 켜지는 문장 무대 */
export function ScrollLitText({ lines }: { lines: Array<{ text: string; accent?: boolean }> }) {
  const sectionRef = useRef<HTMLElement>(null);
  const words = lines.flatMap((line, lineIndex) =>
    line.text.split(" ").map((word, wordIndex) => ({ word, accent: line.accent, lineIndex, first: wordIndex === 0 })),
  );

  useScrollProgress(sectionRef, (progress) => {
    // 앞뒤 여백을 두고 0.1~0.85 구간에서 문장이 모두 켜지도록 보정
    const eased = Math.min(1, Math.max(0, (progress - 0.1) / 0.75));
    sectionRef.current?.style.setProperty("--lit", eased.toFixed(4));
  });

  return (
    <section ref={sectionRef} aria-label="LearnCraft를 만든 이유" className={styles.litSection}>
      <div className={styles.litSticky}>
        <p className={styles.litText} style={{ "--n": words.length } as CSSProperties}>
          {words.map(({ word, accent, lineIndex, first }, index) => (
            <span key={index}>
              {first && lineIndex > 0 ? <br /> : index > 0 ? " " : null}
              <span
                className={cn(styles.litWord, accent && styles.litAccent)}
                style={{ "--i": index } as CSSProperties}
              >
                {word}
              </span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
