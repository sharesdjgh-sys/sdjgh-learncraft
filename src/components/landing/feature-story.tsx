"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppScreen, DeviceFrame } from "./app-screen";
import { AppVideo } from "./app-video";
import { graphShot, videos, type LandingVideo } from "./landing-data";
import { useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

type Step = {
  key: string; label: string; title: [string, string];
  shortLabel: string; summary: string;
  body: Array<{ text: string; emphasis: string }>;
  points: string[];
  video?: LandingVideo; phoneVideo?: LandingVideo;
  selection?: string[];
};
const steps: Step[] = [
  {
    key: "textbook", label: "학년·과목·단원 고르기", title: ["내 학년과 과목부터,", "오늘 공부할 단원까지."],
    shortLabel: "단원", summary: "학년과 과목을 고른 다음, 교과서 목차에서 공부할 단원을 선택해요.",
    body: [
      { text: "내 학년과 과목을 고른 뒤, ", emphasis: "교과서 목차에서 단원을 선택해요." },
      { text: "학습 목표로 배울 내용을 확인하고, ", emphasis: "질문 예시로 공부를 시작해요." },
    ],
    points: ["우리 학교 교과서 목차", "질문이 막막할 땐 예시부터"],
    selection: ["학년", "과목", "단원"],
    video: videos.selection, phoneVideo: videos.phoneSelection,
  },
  {
    key: "question", label: "질문하고 이해하기", title: ["고른 단원에서,", "궁금한 것부터."],
    shortLabel: "질문", summary: "내 말로 물어보고 설명이 어렵다면 ‘더 쉽게 설명’을 눌러 보세요.",
    body: [
      { text: "단원을 골랐다면 ", emphasis: "모르는 부분을 내 말로 물어보세요." },
      { text: "한 번에 이해되지 않아도 괜찮아요. ", emphasis: "‘더 쉽게 설명’으로 다시 물어봐요." },
    ],
    points: ["직접 질문하거나 예시로 시작", "4가지 답변 방식과 쉬운 재설명"],
    video: videos.askDesktop, phoneVideo: videos.askPhone,
  },
  {
    key: "visual", label: "그림으로 이해하기", title: ["글로 안 풀리면,", "그림으로."],
    shortLabel: "그림", summary: "식이 어렵다면 그래프를 요청해 보세요. 꼭짓점과 대칭축을 눈으로 짚어 봐요.",
    body: [
      { text: "식만 봐서는 감이 오지 않을 때, ", emphasis: "그래프를 함께 요청해 보세요." },
      { text: "꼭짓점과 대칭축을 눈으로 짚으며 ", emphasis: "식이 나타내는 모양을 이해해요." },
    ],
    points: ["설명과 그림을 한 화면에서", "그래프·지도·도형·흐름도"],
  },
  {
    key: "quiz", label: "직접 확인하기", title: ["알 것 같다면,", "한 문제."],
    shortLabel: "확인", summary: "방금 배운 내용으로 한 문제를 풀어 봐요. 막히면 힌트를 열어 보세요.",
    body: [
      { text: "방금 배운 내용으로 ", emphasis: "확인 문제를 직접 풀어봐요." },
      { text: "막히면 힌트를 열어 다시 생각해 보고, ", emphasis: "채점과 풀이로 이해를 점검해요." },
    ],
    points: ["필요한 만큼 단계별 힌트", "바로 확인하는 채점과 풀이"],
    video: videos.quiz, phoneVideo: videos.phoneQuiz,
  },
  {
    key: "review", label: "다시 꺼내 보기", title: ["좋은 설명은,", "내 북마크에."],
    shortLabel: "복습", summary: "다시 볼 설명은 북마크에 저장해요. 과목과 단원별로 찾아볼 수 있어요.",
    body: [
      { text: "다시 보고 싶은 설명은 ", emphasis: "북마크에 저장해 두세요." },
      { text: "복습할 때 과목·단원별로 찾아보고, ", emphasis: "그림이 담긴 PDF로도 꺼내 봐요." },
    ],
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

function StepMedia({ step, active, mobile = false, onEnded }: {
  step: Step; active: boolean; mobile?: boolean; onEnded?: () => void;
}) {
  return (
    <figure className={styles.stepFigure}>
      {mobile ? (
        step.phoneVideo ? (
          <DeviceFrame variant="phone" className="mx-auto max-w-[340px]">
            <AppVideo video={step.phoneVideo} active={active} onEnded={onEnded} />
          </DeviceFrame>
        ) : <AppScreen shot={graphShot} sizes="92vw" />
      ) : (
        <DeviceFrame label={step.video?.label ?? graphShot.label} className={styles.stageFrame}>
          <div className={styles.stageBox}>
            {step.video ? <AppVideo video={step.video} active={active} onEnded={onEnded} className="h-full w-full" /> :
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
    const position = Math.max(0, Math.min(steps.length - 1, progress * (steps.length - 1)));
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
    window.scrollTo({ top: top + index / (steps.length - 1) * travel, behavior: "smooth" });
  }

  return (
    <section ref={sectionRef} data-horizontal-story className={styles.pinnedStory} aria-label="다섯 단계 학습 안내">
      {steps.slice(1).map((step, index) => (
        <span key={step.key} data-snap-point className={styles.storySnapPoint} aria-hidden="true"
          style={{ "--snap-position": (index + 1) / (steps.length - 1) } as CSSProperties} />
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

const graphReadingTime = 6000;

function CompactStory() {
  const storyRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const step = steps[current];
  const advance = useCallback(() => {
    setCurrent(index => (index + 1) % steps.length);
  }, []);

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;
    const mobile = window.matchMedia("(max-width: 1023px) and (prefers-reduced-motion: no-preference)");
    let inView = false;
    const sync = () => setAutoAdvance(mobile.matches && inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .4;
      sync();
    }, { threshold: [0, .4] });
    observer.observe(story);
    mobile.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // The graph is the only step without a recording to signal completion.
  useEffect(() => {
    if (!autoAdvance || step.video || step.phoneVideo) return;
    const timer = window.setTimeout(advance, graphReadingTime);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, step, advance]);

  return (
    <div ref={storyRef} className={cn(styles.shell, styles.compactStory)}>
      <nav aria-label="학습 단계 선택">
        {steps.map((entry, index) => (
          <button key={entry.key} type="button" aria-current={current === index ? "step" : undefined}
            aria-label={entry.label} onClick={() => setCurrent(index)}>
            <span>0{index + 1}</span>{entry.shortLabel}
          </button>
        ))}
      </nav>
      <article key={step.key} className={styles.compactStep} aria-live={autoAdvance ? "off" : "polite"}>
        <div>
          <h3 className={styles.storyTitle}>{step.title[0]}<br /><span>{step.title[1]}</span></h3>
          <p className={styles.stepBody}>{step.summary}</p>
        </div>
        <div className="sm:hidden"><StepMedia step={step} active mobile onEnded={autoAdvance ? advance : undefined} /></div>
        <div className="hidden sm:block"><StepMedia step={step} active onEnded={autoAdvance ? advance : undefined} /></div>
      </article>
    </div>
  );
}

export function FeatureStory() {
  return (
    <section id="how-it-works" aria-labelledby="story-title" className={styles.storySection}>
      <h2 id="story-title" className="sr-only">나에게 맞는 공부의 순서</h2>
      <PinnedStory />
      <CompactStory />
    </section>
  );
}
