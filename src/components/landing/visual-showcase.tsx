import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { featuredVisuals, moreVisuals, type LandingVisualItem } from "./landing-data";
import { Reveal } from "./scroll-kit";
import styles from "./landing.module.css";

function VisualCaption({ item }: { item: LandingVisualItem }) {
  return (
    <figcaption className={styles.showcaseCaption}>
      <p className="flex items-center gap-2 text-[.92rem] font-bold text-ink">
        <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[.72rem] font-bold text-brand-dark">{item.subject}</span>
        {item.label}
      </p>
      <p className="mt-1.5 text-[.88rem] leading-6 text-ink-3">{item.caption}</p>
    </figcaption>
  );
}

/** 실제 답변에 그려진 그림을 바둑판(벤토) 배치로 한눈에 보여 줍니다. */
export function VisualShowcase() {
  return (
    <section aria-labelledby="visual-title" className={styles.showcase}>
      <div className={styles.showcaseAurora} aria-hidden="true" />
      <div className={cn(styles.shell, "relative py-24 sm:py-32")}>
        <Reveal className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className={cn(styles.eyebrow, "text-violet-300")}>그림으로 배우는 과목들</p>
            <h2 id="visual-title" className={cn(styles.sectionTitle, "mt-4 text-white")}>
              말로 어려운 건,
              <br />
              그림으로 그려 줘요.
            </h2>
          </div>
          <p className="max-w-[31rem] text-[1rem] leading-8 text-white/65 [text-wrap:pretty] lg:justify-self-end">
            지도, 개념 그림, 그래프, 도형, 흐름도까지. 답변에 그림이 필요하면 LearnCraft가 그 자리에서 정확하게
            그려 넣어요. 아래는 모두 LearnCraft가 직접 그린 그림이에요.
          </p>
        </Reveal>

        {/* 첫 줄: 두 그림의 높이가 같도록 원래 비율만큼 폭을 나눕니다. */}
        <div className={cn(styles.showcaseRow, "mt-12 sm:mt-16")}>
          {featuredVisuals.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 120}
              className={styles.showcaseFeatured}
              style={{ "--aspect": item.image.width / item.image.height } as CSSProperties}
            >
              <figure className={styles.showcaseCard}>
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="(max-width: 1023px) 100vw, 60vw"
                  className="block h-auto w-full"
                />
                <VisualCaption item={item} />
              </figure>
            </Reveal>
          ))}
        </div>

        {/* 둘째 줄: 같은 크기 카드 세 장 */}
        <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 md:grid-cols-3">
          {moreVisuals.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <figure className={cn(styles.showcaseCard, "h-full")}>
                <div
                  className={styles.showcaseBox}
                  style={{ "--aspect": item.image.width / item.image.height } as CSSProperties}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-contain"
                  />
                </div>
                <VisualCaption item={item} />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
