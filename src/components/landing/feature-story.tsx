"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppScreen, DeviceFrame } from "./app-screen";
import { AppVideo } from "./app-video";
import { graphShot, videos, type LandingVideo } from "./landing-data";
import { Reveal, useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

type Step = {
  key: string; label: string; title: [string, string];
  body: Array<{ text: string; emphasis: string }>;
  question: string; points: string[];
  video?: LandingVideo; phoneVideo?: LandingVideo;
  selection?: string[];
};
const steps: Step[] = [
  {
    key: "textbook", label: "학년·과목·단원 고르기", title: ["내 학년과 과목부터,", "오늘 공부할 단원까지."],
    body: [
      { text: "내 학년과 과목을 고른 뒤, ", emphasis: "교과서 목차에서 단원을 선택해요." },
      { text: "무엇부터 물어볼지 막막하다면 ", emphasis: "학습 목표와 질문 예시부터 살펴보세요." },
    ],
    question: "내가 배우는 내용으로 시작하고 싶어.",
    points: ["우리 학교 교과서 목차", "질문이 막막할 땐 예시부터"],
    selection: ["학년", "과목", "단원"],
    video: videos.selection, phoneVideo: videos.phoneSelection,
  },
  {
    key: "question", label: "질문하고 이해하기", title: ["고른 단원에서,", "궁금한 것부터."],
    body: [
      { text: "궁금한 내용을 직접 적거나 ", emphasis: "질문 예시로 시작해 보세요." },
      { text: "설명이 어렵다면 ", emphasis: "‘더 쉽게 설명’으로 다시 물어보세요." },
    ],
    question: "이 부분이 왜 이렇게 되는지 모르겠어.",
    points: ["직접 질문하거나 예시로 시작", "4가지 답변 방식과 쉬운 재설명"],
    video: videos.askDesktop, phoneVideo: videos.askPhone,
  },
  {
    key: "visual", label: "그림으로 이해하기", title: ["글로 안 풀리면,", "그림으로."],
    body: [
      { text: "식만 봐서는 감이 오지 않을 때, ", emphasis: "그래프를 함께 요청해 보세요." },
      { text: "꼭짓점과 대칭축을 짚으며 ", emphasis: "식과 그림을 연결해 이해해요." },
    ],
    question: "이 식은 어떤 모양의 그래프야?",
    points: ["설명과 그림을 한 화면에서", "그래프·지도·도형·흐름도"],
  },
  {
    key: "quiz", label: "직접 확인하기", title: ["알 것 같다면,", "한 문제."],
    body: [
      { text: "방금 배운 내용으로 ", emphasis: "확인 문제를 직접 풀어봐요." },
      { text: "막히면 힌트를 열고, ", emphasis: "채점과 풀이로 이해를 점검해요." },
    ],
    question: "진짜 이해한 건지 확인하고 싶어.",
    points: ["필요한 만큼 단계별 힌트", "바로 확인하는 채점과 풀이"],
    video: videos.quiz, phoneVideo: videos.phoneQuiz,
  },
  {
    key: "review", label: "다시 꺼내 보기", title: ["좋은 설명은,", "내 북마크에."],
    body: [
      { text: "다시 보고 싶은 설명은 ", emphasis: "북마크에 저장해 두세요." },
      { text: "과목·단원별로 찾거나 ", emphasis: "그림이 담긴 PDF로 꺼내 보세요." },
    ],
    question: "이 설명, 시험 전에 다시 보고 싶어.",
    points: ["과목·단원별 정리와 검색", "북마크와 PDF로 복습"],
    video: videos.bookmark, phoneVideo: videos.phoneBookmark,
  },
];

function StepText({ index }: { index: number }) {
  const step = steps[index];
  return (
    <div className={styles.stepCopy}>
      <div className={styles.stepHeading}>
      <p className={styles.stepNumber}><span>0{index + 1}</span> {step.label}</p>
      <p className={styles.studentQuestion}>“{step.question}”</p>
      <h3 className={styles.storyTitle}>{step.title[0]}<br /><span>{step.title[1]}</span></h3>
      {step.selection && (
        <ol className={styles.selectionSequence} aria-label="학습 범위 선택 순서">
          {step.selection.map((label, index) => (
            <li key={label}><span>{index + 1}</span>{label}</li>
          ))}
        </ol>
      )}
      </div>
      <div className={styles.stepBody}>{step.body.map(({ text, emphasis }) => (
        <p key={emphasis}>{text}<strong>{emphasis}</strong></p>
      ))}</div>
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
          <DeviceFrame variant="phone" className="mx-auto max-w-[340px]">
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
    </figure>
  );
}

function PinnedStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [playingStep, setPlayingStep] = useState(-1);
  useScrollProgress(sectionRef, progress => {
    // Match each horizontal scene to its existing vertical snap position.
    const position = Math.max(0, Math.min(steps.length - 1, progress * steps.length - .1));
    setActive(Math.round(position));
    // Pause recordings during travel; decode only the scene that has landed.
    const bounds = sectionRef.current?.getBoundingClientRect();
    const visible = bounds && bounds.top < window.innerHeight * .45 && bounds.bottom > 0;
    setPlayingStep(visible && Math.abs(position - Math.round(position)) < .015 ? Math.round(position) : -1);
    sectionRef.current?.style.setProperty("--story-position", position.toFixed(5));
    sectionRef.current?.style.setProperty("--story-completion", ((position + 1) / steps.length).toFixed(5));
  });

  function jumpTo(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (index + 0.1) / steps.length * travel, behavior: "smooth" });
  }

  return (
    <section ref={sectionRef} data-horizontal-story className={styles.pinnedStory} aria-label="다섯 단계 학습 안내">
      {steps.map((step, index) => (
        <span key={step.key} data-snap-point className={styles.storySnapPoint} aria-hidden="true"
          style={{ "--snap-position": (index + 0.1) / steps.length } as CSSProperties} />
      ))}
      <div className={styles.storySticky}>
        <div className={styles.shell}>
          <nav className={styles.storyNav} aria-label="학습 단계 바로 보기">
            {steps.map((step, index) => (
              <button type="button" key={step.key} aria-current={active === index ? "step" : undefined} aria-controls={`learning-step-${step.key}`}
                onClick={() => jumpTo(index)} className={cn(styles.storyNavItem, active === index && styles.storyNavActive)}>
                <span>0{index + 1}</span>{step.label}
              </button>
            ))}
          </nav>
          <div className={styles.storyViewport}>
            <div className={styles.storyTrack}>
              {steps.map((step, index) => (
                <article id={`learning-step-${step.key}`} key={step.key} className={cn(styles.storySlide, styles.storyGrid)} data-copy-ready={index === playingStep}
                  aria-hidden={index !== active} inert={index !== active}>
                  <StepText index={index} />
                  <div className={styles.storyStage}>
                    <div className={styles.panelGlow} aria-hidden="true" />
                    <div className={styles.storyMedia}><StepMedia step={step} active={index === playingStep} /></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className={styles.storyJourney}>
            <p className={styles.storyScrollHint}>스크롤하면 옆으로 이어져요 <ArrowRight size={13} aria-hidden="true" /></p>
            <div className={styles.storyJourneyLine} aria-hidden="true"><span /></div>
            <span className={styles.storyCount}>0{active + 1}<span> / 05</span></span>
          </div>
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
