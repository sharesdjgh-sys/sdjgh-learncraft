"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SmartCampusSso } from "@/components/auth/smart-campus-sso";
import { cn } from "@/lib/utils";
import { AppScreen } from "./app-screen";
import { phoneScreens, screens } from "./landing-data";
import { useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);

  useScrollProgress(
    stageRef,
    (progress) => {
      // 화면에 들어온 직후엔 뒤로 누워 있다가, 스크롤할수록 정면으로 세워집니다.
      const tilt = Math.max(0, 1 - progress * 2.4);
      stageRef.current?.style.setProperty("--tilt", tilt.toFixed(4));
    },
    "pass",
  );

  return (
    <section className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className="relative mx-auto max-w-[1180px] px-5 pt-16 text-center sm:px-8 sm:pt-24">
        <p className={cn(styles.heroIn, "inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface/80 px-3.5 py-1.5 text-[.8rem] font-bold text-brand-dark backdrop-blur")}>
          <span className="size-1.5 rounded-full bg-brand" />
          서대전여고 학생을 위한 AI 튜터
        </p>
        <h1 className={cn(styles.heroIn, styles.displayTitle, "mx-auto mt-6")} style={{ animationDelay: "80ms" }}>
          우리 학교 교과서를
          <br />
          <span className={styles.gradientText}>아는 AI 튜터.</span>
        </h1>
        <p
          className={cn(styles.heroIn, "mx-auto mt-6 max-w-[36rem] text-[1.02rem] leading-8 text-ink-3 sm:text-[1.14rem]")}
          style={{ animationDelay: "160ms" }}
        >
          배운 범위 안에서, 내 수준에 맞게, 그림까지 그려 설명해요.{" "}
          <br className="hidden sm:block" />
          이해했는지 확인하고, 저장해 두고 다시 공부할 수 있어요.
        </p>
        <div className={cn(styles.heroIn, "mt-9 flex flex-col items-center gap-4")} style={{ animationDelay: "240ms" }}>
          <Link href="/login" className={styles.primaryCta}>
            학교 계정으로 시작하기
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <div className="w-full max-w-[28rem]">
            <SmartCampusSso />
          </div>
        </div>
      </div>

      <div ref={stageRef} className={cn(styles.heroStage, "relative mx-auto mt-14 max-w-[1120px] px-4 sm:mt-20 sm:px-8")}>
        <div className={styles.heroTilt}>
          <AppScreen shot={screens.answer} sizes="(max-width: 1120px) 100vw, 1060px" preload className="hidden sm:block" />
          <AppScreen shot={phoneScreens.answer} variant="phone" sizes="300px" preload className="mx-auto max-w-[300px] sm:hidden" />
        </div>
        <p className="mt-4 text-center text-[.78rem] font-medium text-ink-5">실제 LearnCraft 학습 화면</p>
      </div>

      <p className="relative mt-8 flex items-center justify-center gap-1.5 pb-6 text-[.8rem] font-semibold text-ink-5">
        스크롤해서 둘러보기
        <ChevronDown size={15} className={styles.bob} aria-hidden="true" />
      </p>
    </section>
  );
}
