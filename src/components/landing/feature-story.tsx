"use client";

import { useRef, useState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppScreen } from "./app-screen";
import { phoneScreens, screens, type LandingScreen } from "./landing-data";
import { Reveal, useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

const steps: Array<{
  key: string;
  eyebrow: string;
  title: ReactNode;
  body: string;
  points: string[];
  shot: LandingScreen;
  phoneShot?: LandingScreen;
}> = [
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
    body: "학년·교과·수강 과목을 고르면 우리 학교가 쓰는 교과서 목차가 그대로 펼쳐져요. 단원마다 학습 목표와 미리 알아야 할 개념을 먼저 보여 주고, 그 범위 안에서 설명해요.",
    points: ["단원별 학습 목표와 학습 준비 확인", "아직 안 배운 공식으로 풀지 않아요"],
    shot: screens.unit,
    phoneShot: phoneScreens.unit,
  },
  {
    key: "level",
    eyebrow: "수준 맞춤",
    title: (
      <>
        같은 질문도
        <br />내 수준에 맞게.
      </>
    ),
    body: "빠른 요약부터 원리 탐구까지 4가지 답변 방식 중에 고르면 돼요. 매번 “쉽게 설명해 줘”라고 적지 않아도 되고, 대화 중에도 언제든 바꿀 수 있어요.",
    points: ["빠른 요약 · 개념부터 · 문제 적용 · 원리 탐구", "답변 뒤 ‘더 쉽게 설명 / 원리까지 깊게’로 이어서"],
    shot: screens.levels,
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
    body: "“그래프로도 보여 줘”라고 하면 답변 안에 정확한 그래프를 그려요. 꼭짓점, 절편, 대칭축까지 이름표를 달아서 식과 그림을 함께 보며 이해할 수 있어요.",
    points: ["좌표·점·이름표까지 정확한 그래프", "지도·도형·악보·개념 그림도 그려요"],
    shot: screens.graph,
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
    shot: screens.quiz,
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
    shot: screens.notebook,
    phoneShot: phoneScreens.notebook,
  },
];

function StepText({ index, compact = false }: { index: number; compact?: boolean }) {
  const step = steps[index];
  return (
    <div>
      <p className="flex items-center gap-2.5 text-[.84rem] font-bold text-brand">
        <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-6 bg-brand/40" />
        {step.eyebrow}
      </p>
      <h3 className={cn(styles.sectionTitle, compact ? "mt-3" : "mt-4")}>{step.title}</h3>
      <p className="mt-5 max-w-[30rem] text-[1rem] leading-8 text-ink-3">{step.body}</p>
      <ul className="mt-6 space-y-2.5">
        {step.points.map((point) => (
          <li key={point} className="flex items-center gap-2.5 text-[.92rem] font-semibold text-ink-2">
            <CheckCircle2 size={17} className="shrink-0 text-brand" />
            {point}
          </li>
        ))}
      </ul>
    </div>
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
    <section ref={sectionRef} className="relative hidden lg:block" style={{ height: `${steps.length * 100 + 20}vh` }}>
      <div className="sticky top-0 flex h-dvh items-center overflow-hidden pt-16">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-center gap-14 px-8">
          <div className="grid grid-cols-[2.5rem_1fr] gap-6">
            <ol className={styles.storyRail} aria-hidden="true">
              {steps.map((step, index) => (
                <li key={step.key} className={cn(styles.storyRailDot, index <= active && styles.storyRailDotOn)}>
                  {String(index + 1).padStart(2, "0")}
                </li>
              ))}
            </ol>
            <div className="relative min-h-[26rem]">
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

          <div className={cn(styles.storyStage, "relative")}>
            <div className={styles.panelGlow} aria-hidden="true" />
            {steps.map((step, index) => (
              <div
                key={step.key}
                className={cn(styles.storyPanel, index === active && styles.storyPanelShown, index < active && styles.storyPanelPast)}
                aria-hidden={index !== active}
              >
                <AppScreen
                  shot={step.shot}
                  sizes="(max-width: 1240px) 58vw, 700px"
                  className={styles.storyScreen}
                  imageClassName={styles.storyScreenImage}
                />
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
    <div className="mx-auto max-w-[680px] space-y-24 px-5 pb-12 sm:px-8 lg:hidden">
      {steps.map((step, index) => (
        <div key={step.key}>
          <Reveal>
            <StepText index={index} compact />
          </Reveal>
          <Reveal delay={120} className="mt-9">
            <AppScreen
              shot={step.shot}
              sizes="(max-width: 680px) 92vw, 640px"
              className={step.phoneShot ? "hidden sm:block" : undefined}
            />
            {step.phoneShot && (
              <AppScreen shot={step.phoneShot} variant="phone" sizes="300px" className="mx-auto max-w-[300px] sm:hidden" />
            )}
          </Reveal>
        </div>
      ))}
    </div>
  );
}

export function FeatureStory() {
  return (
    <section aria-labelledby="story-title" className="relative">
      <div className="mx-auto max-w-[1180px] px-5 pt-24 sm:px-8 lg:pt-32">
        <Reveal>
          <p className={cn(styles.eyebrow, "text-brand")}>LearnCraft로 공부하면</p>
          <h2 id="story-title" className={cn(styles.sectionTitle, "mt-4")}>
            질문 하나가
            <br />
            제대로 된 공부가 되기까지.
          </h2>
          <p className="mt-5 text-[.9rem] font-medium text-ink-4">아래 화면은 모두 실제 LearnCraft에서 질문하고 받은 답변이에요.</p>
        </Reveal>
      </div>
      <div className="mt-16 lg:mt-0">
        <PinnedStory />
        <StackedStory />
      </div>
    </section>
  );
}
