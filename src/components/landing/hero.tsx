"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenText, ChartSpline, ClipboardCheck, Layers } from "lucide-react";
import { SmartCampusSso } from "@/components/auth/smart-campus-sso";
import { cn } from "@/lib/utils";
import { DeviceFrame } from "./app-screen";
import { AppVideo } from "./app-video";
import { videos } from "./landing-data";
import { useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

const highlights = [
  { icon: BookOpenText, label: "교과서 단원 기준" },
  { icon: Layers, label: "4단계 답변 방식" },
  { icon: ChartSpline, label: "그래프·지도 자동" },
  { icon: ClipboardCheck, label: "확인 문제·북마크" },
];

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);

  useScrollProgress(
    stageRef,
    (progress) => {
      // 처음엔 살짝 비스듬히 놓여 있다가 스크롤하면 정면으로 돌아옵니다.
      const tilt = Math.max(0, 1 - progress * 3);
      stageRef.current?.style.setProperty("--tilt", tilt.toFixed(4));
    },
    "pass",
  );

  return (
    <section className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={cn(styles.shell, styles.heroGrid)}>
        <div className="relative text-center lg:text-left">
          <p className={cn(styles.heroIn, "inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface/80 px-3.5 py-1.5 text-[.8rem] font-bold text-brand-dark backdrop-blur")}>
            <span className="size-1.5 rounded-full bg-brand" />
            서대전여고 학생을 위한 AI 튜터
          </p>
          <h1 className={cn(styles.heroIn, styles.heroTitle, "mt-6")} style={{ animationDelay: "80ms" }}>
            우리 학교 교과서를
            <br />
            <span className={styles.gradientText}>아는 AI 튜터.</span>
          </h1>
          <p
            className={cn(styles.heroIn, "mx-auto mt-6 max-w-[34rem] text-[1.02rem] leading-8 text-ink-3 sm:text-[1.12rem] lg:mx-0")}
            style={{ animationDelay: "160ms" }}
          >
            배운 범위 안에서, 내 수준에 맞게, 그래프까지 그려 설명해요. 이해했는지 바로 확인하고, 저장해 두고 시험 전에
            다시 볼 수 있어요.
          </p>
          <div className={cn(styles.heroIn, "mt-9 flex flex-col items-center gap-4 lg:items-start")} style={{ animationDelay: "240ms" }}>
            <Link href="/login" className={styles.primaryCta}>
              학교 계정으로 시작하기
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <div className="w-full max-w-[28rem]">
              <SmartCampusSso />
            </div>
          </div>
          <ul
            className={cn(styles.heroIn, "mx-auto mt-10 grid max-w-[34rem] grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-6 text-left lg:mx-0")}
            style={{ animationDelay: "320ms" }}
          >
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-[.9rem] font-semibold text-ink-2">
                <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-brand-dark">
                  <Icon size={16} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div ref={stageRef} className={cn(styles.heroStage, styles.heroIn)} style={{ animationDelay: "200ms" }}>
          <div className={styles.heroTilt}>
            <DeviceFrame label={videos.askDesktop.label} className="hidden sm:block">
              <AppVideo video={videos.askDesktop} />
            </DeviceFrame>
            <DeviceFrame variant="phone" className="mx-auto max-w-[300px] sm:hidden">
              <AppVideo video={videos.askPhone} />
            </DeviceFrame>
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-[.78rem] font-semibold text-ink-4">
            <span className={styles.liveDot} aria-hidden="true" />
            실제 화면 녹화 · 질문부터 그래프까지
          </p>
        </div>
      </div>
    </section>
  );
}
