"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Markdown } from "@/components/ui/markdown";
import { cn } from "@/lib/utils";
import { landingVisuals } from "./landing-data";
import { useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

/** 세로로 스크롤하면 시각 자료 카드가 가로로 흘러가는 고정 전시장 */
export function VisualScroller() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useScrollProgress(sectionRef, (progress) => {
    const track = trackRef.current;
    if (!track) return;
    const travel = Math.max(0, track.scrollWidth - window.innerWidth);
    // 처음과 끝에 잠깐 머무르도록 진행도를 보정합니다.
    const eased = Math.min(1, Math.max(0, (progress - 0.06) / 0.86));
    track.style.transform = `translate3d(${(-eased * travel).toFixed(1)}px, 0, 0)`;
    sectionRef.current?.style.setProperty("--gallery", eased.toFixed(4));
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="visual-title"
      className={styles.gallerySection}
      style={{ height: `calc(100dvh + ${Math.round(distance * 1.15)}px)` }}
    >
      <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden pt-16">
        <div className={styles.galleryAurora} aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-[1180px] px-5 sm:px-8">
          <p className={cn(styles.eyebrow, "text-violet-300")}>그림으로 배우는 과목들</p>
          <h2 id="visual-title" className={cn(styles.sectionTitle, "mt-3 text-white")}>
            말로 어려운 건,
            <br />
            그림으로 그려 줘요.
          </h2>
        </div>

        <div ref={trackRef} className={cn(styles.galleryTrack, "relative mt-10 flex w-max gap-5 px-5 sm:gap-7 sm:px-8 lg:px-[max(2rem,calc((100vw-1180px)/2+2rem))]")}>
          {landingVisuals.map((item, index) => (
            <article key={item.id} className={styles.galleryCard}>
              <div className="flex items-center justify-between gap-3 px-5 pt-4">
                <p className="flex items-center gap-2 text-[.8rem] font-bold text-ink">
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[.7rem] text-brand-dark">{item.subject}</span>
                  {item.label}
                </p>
                <span className="tabular-nums text-[.74rem] font-bold text-ink-5">
                  {String(index + 1).padStart(2, "0")} / {String(landingVisuals.length).padStart(2, "0")}
                </span>
              </div>
              <div className={styles.galleryRender}>
                {item.image ? (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(max-width: 640px) 84vw, 540px"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Markdown textSize="small">{item.markdown ?? ""}</Markdown>
                )}
              </div>
              <p className="border-t border-line px-5 py-4 text-[.86rem] leading-6 text-ink-3">{item.caption}</p>
            </article>
          ))}
        </div>

        <div className="relative mx-auto mt-8 w-full max-w-[1180px] px-5 sm:px-8" aria-hidden="true">
          <div className="h-[3px] w-40 overflow-hidden rounded-full bg-white/15">
            <div className={styles.galleryMeter} />
          </div>
        </div>
      </div>
    </section>
  );
}
