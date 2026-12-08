"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppScreen, DeviceFrame } from "./app-screen";
import { AppVideo } from "./app-video";
import { graphShot, videos, type LandingVideo } from "./landing-data";
import { Reveal, useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

type Step = {
  key: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  points: string[];
  video?: LandingVideo;
  /** 휴대폰 화면에서 따로 녹화한 같은 장면 */
  phoneVideo?: LandingVideo;
};

const steps: Step[] = [
  {
    key: "textbook",
    eyebrow: "교과서 기준",
    title: (
      <>
        우리 학교 교과서
        <br />
        목차 그대로.
      </>
    ),
    body: "학년·교과·수강 과목을 고르면 우리 학교 교과서 목차가 그대로 펼쳐져요. 단원을 누르면 학습 목표와 미리 알아야 할 개념을 먼저 보여 주고, 그 범위 안에서 설명해요.",
    points: ["단원별 학습 목표와 학습 준비 확인", "아직 안 배운 공식으로 풀지 않아요"],
    video: videos.unit,
    phoneVideo: videos.phoneUnit,
  },
  {
    key: "level",
    eyebrow: "수준 맞춤",
    title: (
      <>
        어려우면 더 쉽게,
        <br />
        궁금하면 더 깊게.
      </>
    ),
    body: "빠른 요약부터 원리 탐구까지 4가지 답변 방식을 고를 수 있어요. 답을 듣고도 어렵다면 ‘더 쉽게 설명’ 한 번이면 비유와 쉬운 말로 다시 설명해 줘요.",
    points: ["빠른 요약 · 개념부터 · 문제 적용 · 원리 탐구", "더 쉽게 설명 · 원리까지 깊게 · 전체 풀이 보기"],
    video: videos.easier,
    phoneVideo: videos.phoneEasier,
  },
  {
    key: "visual",
    eyebrow: "그림으로 이해",
    title: (
      <>
        그래프가 필요하면
        <br />
        그래프를 그려 줘요.
      </>
    ),
    body: "“그래프로도 보여 줘”라고 하면 답변 안에 정확한 그래프를 그려요. 꼭짓점, 절편, 대칭축까지 이름표를 달아 식과 그림을 함께 보며 이해할 수 있어요.",
    points: ["좌표·점·이름표까지 정확한 그래프", "지도·도형·흐름도·개념 그림도 그려요"],
  },
  {
    key: "quiz",
    eyebrow: "확인 문제",
    title: (
      <>
        이해했는지
        <br />
        바로 확인해요.
      </>
    ),
    body: "‘확인 문제 풀기’를 누르면 방금 배운 내용으로 문제가 나와요. 힌트를 한 단계씩 열어 보고, 답을 입력하면 바로 채점과 풀이를 보여 줘요.",
    points: ["단계별 힌트 · 즉시 채점 · 풀이", "틀린 문제는 오답 기록으로 다시"],
    video: videos.quiz,
    phoneVideo: videos.phoneQuiz,
  },
  {
    key: "review",
    eyebrow: "다시 공부",
    title: (
      <>
        저장한 것만 모아
        <br />
        시험 전에 다시.
      </>
    ),
    body: "마음에 든 답변은 북마크 한 번으로 저장돼요. 과목·단원별 목차로 자동 정리되고, 검색하거나 그림까지 담긴 PDF로 저장해 시험 전에 다시 볼 수 있어요.",
    points: ["과목·단원별 북마크 목차와 검색", "저장한 답변 · 오답 기록 · PDF 저장"],
    video: videos.bookmark,
    phoneVideo: videos.phoneBookmark,
  },
];

function StepText({ index, compact = false }: { index: number; compact?: boolean }) {
  const step = steps[index];
  return (
    <div>
      <p className="flex items-center gap-2.5 text-[.86rem] font-bold text-brand">
        <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-6 bg-brand/40" />
        {step.eyebrow}
      </p>
      <h3 className={cn(styles.storyTitle, compact ? "mt-3" : "mt-4")}>{step.title}</h3>
      <p className="mt-5 max-w-[32rem] text-[1rem] leading-8 text-ink-3 sm:text-[1.05rem]">{step.body}</p>
      <ul className="mt-6 space-y-2.5">
        {step.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[.94rem] font-semibold leading-6 text-ink-2">
            <CheckCircle2 size={17} className="mt-[3px] shrink-0 text-brand" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 단계별 화면: 데스크톱은 모든 단계를 같은 비율·같은 크기 틀에, 모바일은 휴대폰 녹화로 */
function StepMedia({ step, active, mobile = false }: { step: Step; active: boolean; mobile?: boolean }) {
  if (mobile && step.phoneVideo) {
    return (
      <DeviceFrame variant="phone" className="mx-auto max-w-[300px]">
        <AppVideo video={step.phoneVideo} active={active} />
      </DeviceFrame>
    );
  }
  if (mobile) {
    return <AppScreen shot={graphShot} sizes="92vw" />;
  }
  return (
    <DeviceFrame label={step.video?.label ?? graphShot.label} className={styles.stageFrame}>
      <div className={styles.stageBox}>
        {step.video ? (
          <AppVideo video={step.video} active={active} className="h-full w-full object-cover" />
        ) : (
          <Image
            src={graphShot.src}
            alt={graphShot.alt}
            fill
            sizes="(max-width: 1600px) 60vw, 980px"
            className="object-contain p-[4%]"
          />
        )}
      </div>
    </DeviceFrame>
  );
}

/** 데스크톱: 화면에 고정된 무대에서 스크롤 위치에 따라 단계와 실제 화면이 넘어갑니다. */
function PinnedStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useScrollProgress(sectionRef, (progress) => {
    setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    sectionRef.current?.style.setProperty("--story", progress.toFixed(4));
  });

  return (
    <section ref={sectionRef} className="relative hidden lg:block" style={{ height: `${steps.length * 110 + 10}vh` }}>
      <div className="sticky top-0 flex h-dvh items-center overflow-hidden pt-16">
        <div className={cn(styles.shell, styles.storyGrid)}>
          <div className="grid grid-cols-[2.5rem_1fr] gap-7">
            <ol className={styles.storyRail} aria-hidden="true">
              {steps.map((step, index) => (
                <li key={step.key} className={cn(styles.storyRailDot, index <= active && styles.storyRailDotOn)}>
                  {String(index + 1).padStart(2, "0")}
                </li>
              ))}
            </ol>
            <div className="relative min-h-[28rem]">
              {steps.map((step, index) => (
                <div
                  key={step.key}
                  className={cn(styles.storyText, index === active && styles.storyTextShown)}
                  aria-hidden={index !== active}
                >
                  <StepText index={index} />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.storyStage}>
            <div className={styles.panelGlow} aria-hidden="true" />
            {steps.map((step, index) => (
              <div
                key={step.key}
                className={cn(styles.storyPanel, index === active && styles.storyPanelShown, index < active && styles.storyPanelPast)}
                aria-hidden={index !== active}
              >
                <StepMedia step={step} active={index === active} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 모바일·태블릿: 단계마다 설명 → 실제 화면 순서로 쌓입니다. */
function StackedStory() {
  return (
    <div className={cn(styles.shell, "space-y-24 pb-12 lg:hidden")}>
      {steps.map((step, index) => (
        <div key={step.key} className="mx-auto max-w-[760px]">
          <Reveal>
            <StepText index={index} compact />
          </Reveal>
          <Reveal delay={120} className="mt-9">
            <div className="sm:hidden">
              <StepMedia step={step} active mobile />
            </div>
            <div className="hidden sm:block">
              <StepMedia step={step} active />
            </div>
          </Reveal>
        </div>
      ))}
    </div>
  );
}

export function FeatureStory() {
  return (
    <section aria-labelledby="story-title" className="relative">
      <div className={cn(styles.shell, "pt-24 lg:pt-32")}>
        <Reveal>
          <p className={cn(styles.eyebrow, "text-brand")}>LearnCraft로 공부하면</p>
          <h2 id="story-title" className={cn(styles.sectionTitle, "mt-4")}>
            질문 하나가
            <br />
            제대로 된 공부가 되기까지.
          </h2>
          <p className="mt-5 flex items-center gap-2 text-[.92rem] font-medium text-ink-4">
            <span className={styles.liveDot} aria-hidden="true" />
            모든 화면은 실제 LearnCraft에서 질문하고 녹화했어요.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 lg:mt-0">
        <PinnedStory />
        <StackedStory />
      </div>
    </section>
  );
}
