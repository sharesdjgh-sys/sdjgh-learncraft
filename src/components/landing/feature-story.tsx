"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppScreen, DeviceFrame } from "./app-screen";
import { AppVideo } from "./app-video";
import { graphShot, videos, type LandingVideo } from "./landing-data";
import { Reveal, useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

type Step = {
  key: string; label: string; title: string; body: string;
  question: string; watch: string; points: string[];
  video?: LandingVideo; phoneVideo?: LandingVideo;
  selection?: string[];
};
const steps: Step[] = [
  {
    key: "textbook", label: "학년·과목·단원 고르기", title: "내 학년과 과목부터, 오늘 공부할 단원까지.",
    body: "먼저 내 학년과 공부할 과목을 골라요. 그다음 우리 학교 교과서 목차에서 단원을 선택해요. 학습 목표와 질문 예시를 확인하면, 무엇부터 물어볼지 정하기 쉬워져요.",
    question: "내가 배우는 내용으로 시작하고 싶어.",
    watch: "학년 → 교과·수강 과목 → 단원을 고르는 순서를 확인해 보세요.",
    points: ["우리 학교 교과서 목차", "질문이 막막할 땐 예시부터"],
    selection: ["학년", "과목", "단원"],
    video: videos.selection, phoneVideo: videos.phoneSelection,
  },
  {
    key: "question", label: "질문하고 이해하기", title: "고른 단원에서, 궁금한 것부터.",
    body: "단원을 고른 뒤 질문창에 궁금한 내용을 적어요. 무엇을 물어볼지 막막하면 질문 예시로 시작해도 좋아요. 설명이 어렵다면 ‘더 쉽게 설명’으로 다시 물어보세요.",
    question: "이 부분이 왜 이렇게 되는지 모르겠어.",
    watch: "선택한 단원에서 질문을 입력하고 답변을 받는 과정을 보세요.",
    points: ["직접 질문하거나 예시로 시작", "4가지 답변 방식과 쉬운 재설명"],
    video: videos.askDesktop, phoneVideo: videos.askPhone,
  },
  {
    key: "visual", label: "그림으로 이해하기", title: "글로 안 풀리면, 그림으로.",
    body: "식만 봐서는 감이 오지 않을 때, 그래프를 함께 요청해 보세요. 꼭짓점과 대칭축이 어디인지 눈으로 짚어볼 수 있어요.",
    question: "이 식은 어떤 모양의 그래프야?",
    watch: "식과 그래프의 꼭짓점·대칭축을 함께 확인해 보세요.",
    points: ["설명과 그림을 한 화면에서", "그래프·지도·도형·흐름도"],
  },
  {
    key: "quiz", label: "직접 확인하기", title: "알 것 같다면, 한 문제.",
    body: "방금 배운 내용으로 확인 문제를 풀어봐요. 막히면 힌트를 열고, 답을 입력한 뒤 채점과 풀이를 확인해요.",
    question: "진짜 이해한 건지 확인하고 싶어.",
    watch: "힌트를 열고 답을 입력하면 채점 결과가 나와요.",
    points: ["필요한 만큼 단계별 힌트", "바로 확인하는 채점과 풀이"],
    video: videos.quiz, phoneVideo: videos.phoneQuiz,
  },
  {
    key: "review", label: "다시 꺼내 보기", title: "좋은 설명은, 내 북마크에.",
    body: "다시 보고 싶은 답변을 저장해 두세요. 과목과 단원별로 찾아보고, 그림이 담긴 PDF로도 꺼내볼 수 있어요.",
    question: "이 설명, 시험 전에 다시 보고 싶어.",
    watch: "저장한 답변이 학습 북마크에 모이는 과정을 보세요.",
    points: ["과목·단원별 정리와 검색", "북마크와 PDF로 복습"],
    video: videos.bookmark, phoneVideo: videos.phoneBookmark,
  },
];

function StepText({ index }: { index: number }) {
  const step = steps[index];
  return (
    <div className={styles.stepCopy}>
      <p className={styles.stepNumber}><span>0{index + 1}</span> {step.label}</p>
      <p className={styles.studentQuestion}>“{step.question}”</p>
      <h3 className={styles.storyTitle}>{step.title}</h3>
      {step.selection && (
        <ol className={styles.selectionSequence} aria-label="학습 범위 선택 순서">
          {step.selection.map((label, index) => (
            <li key={label}><span>{index + 1}</span>{label}</li>
          ))}
        </ol>
      )}
      <p className={styles.stepBody}>{step.body}</p>
      <ul className={styles.stepPoints}>{step.points.map(point => (
        <li key={point}><Check size={15} aria-hidden="true" />{point}</li>
      ))}</ul>
    </div>
  );
}

function StepMedia({ step, active, mobile = false }: { step: Step; active: boolean; mobile?: boolean }) {
  return (
    <figure className={styles.stepFigure}>
      {mobile ? (
        step.phoneVideo ? (
          <DeviceFrame variant="phone" className="mx-auto max-w-[270px]">
            <AppVideo video={step.phoneVideo} active={active} />
          </DeviceFrame>
        ) : <AppScreen shot={graphShot} sizes="92vw" />
      ) : (
        <DeviceFrame label={step.video?.label ?? graphShot.label} className={styles.stageFrame}>
          <div className={styles.stageBox}>
            {step.video ? <AppVideo video={step.video} active={active} className="h-full w-full" /> :
              <Image src={graphShot.src} alt={graphShot.alt} fill sizes="(max-width: 1023px) 90vw, 60vw" className="object-contain p-[4%]" />}
          </div>
        </DeviceFrame>
      )}
      <figcaption className={styles.watchCaption}>
        <span><ArrowUpRight size={14} aria-hidden="true" /> 여기 보세요</span>
        {step.watch}
      </figcaption>
    </figure>
  );
}

function PinnedStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useScrollProgress(sectionRef, progress => {
    setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    sectionRef.current?.style.setProperty("--story", progress.toFixed(4));
  });

  function jumpTo(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (index + 0.1) / steps.length * travel, behavior: "smooth" });
  }

  return (
    <section ref={sectionRef} className={styles.pinnedStory} aria-label="다섯 단계 학습 안내">
      {steps.map((step, index) => (
        <span key={step.key} className={styles.storySnapPoint} aria-hidden="true"
          style={{ "--snap-position": (index + 0.1) / steps.length } as CSSProperties} />
      ))}
      <div className={styles.storySticky}>
        <div className={styles.shell}>
          <nav className={styles.storyNav} aria-label="학습 단계 바로 보기">
            {steps.map((step, index) => (
              <button type="button" key={step.key} aria-current={active === index ? "step" : undefined}
                onClick={() => jumpTo(index)} className={cn(styles.storyNavItem, active === index && styles.storyNavActive)}>
                <span>0{index + 1}</span>{step.label}
              </button>
            ))}
          </nav>
          <div className={styles.storyGrid}>
            <div className={styles.storyCopyStack}>
              {steps.map((step, index) => (
                <div key={step.key} className={cn(styles.storyText, index === active && styles.storyTextShown)}
                  aria-hidden={index !== active} inert={index !== active}>
                  <StepText index={index} />
                </div>
              ))}
            </div>
            <div className={styles.storyStage}>
              <div className={styles.panelGlow} aria-hidden="true" />
              {steps.map((step, index) => (
                <div key={step.key} className={cn(styles.storyPanel, index === active && styles.storyPanelShown, index < active && styles.storyPanelPast)}
                  aria-hidden={index !== active} inert={index !== active}>
                  <StepMedia step={step} active={index === active} />
                </div>
              ))}
            </div>
          </div>
          <p className={styles.storyScrollHint}>스크롤하면 다음 단계로 이어져요 <ArrowDown size={13} aria-hidden="true" /></p>
        </div>
      </div>
    </section>
  );
}

function StackedStory() {
  return (
    <div className={cn(styles.shell, styles.stackedStory)}>
      {steps.map((step, index) => (
        <article key={step.key} className={styles.stackedStep}>
          <Reveal><StepText index={index} /></Reveal>
          <Reveal delay={100}>
            <div className="sm:hidden"><StepMedia step={step} active mobile /></div>
            <div className="hidden sm:block"><StepMedia step={step} active /></div>
          </Reveal>
        </article>
      ))}
    </div>
  );
}

/** Lead with written guidance; the adjacent recording illustrates each step. */
export function FeatureStory() {
  return (
    <section id="how-it-works" aria-labelledby="story-title" className={styles.storySection}>
      <div className={cn(styles.shell, styles.sectionIntro)}>
        <Reveal>
          <p className={styles.eyebrow}>나에게 맞는 공부의 순서</p>
          <h2 id="story-title" className={styles.sectionTitle}>질문 하나에서,<br /><span className={styles.accentText}>내가 아는 것</span> 하나로.</h2>
        </Reveal>
        <p className={styles.sectionDescription}>학년·과목·단원 선택부터 질문과 복습까지.<br />단계별 설명과 실제 화면으로 살펴보세요.</p>
      </div>
      <PinnedStory />
      <StackedStory />
    </section>
  );
}
