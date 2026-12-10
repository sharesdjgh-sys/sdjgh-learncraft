"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppScreen, DeviceFrame } from "./app-screen";
import { AppVideo } from "./app-video";
import { graphShot, videos, type LandingVideo } from "./landing-data";
import { Reveal, useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

type Step = {
  key: string; label: string; title: [string, string];
  body: Array<{ text: string; emphasis: string }>;
  points: string[];
  video?: LandingVideo; phoneVideo?: LandingVideo;
  selection?: string[];
};
const steps: Step[] = [
  {
    key: "textbook", label: "학년·과목·단원 고르기", title: ["내 학년과 과목부터,", "오늘 공부할 단원까지."],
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
    body: [
      { text: "단원을 골랐다면 ", emphasis: "모르는 부분을 내 말로 물어보세요." },
      { text: "한 번에 이해되지 않아도 괜찮아요. ", emphasis: "‘더 쉽게 설명’으로 다시 물어봐요." },
    ],
    points: ["직접 질문하거나 예시로 시작", "4가지 답변 방식과 쉬운 재설명"],
    video: videos.askDesktop, phoneVideo: videos.askPhone,
  },
  {
    key: "visual", label: "그림으로 이해하기", title: ["글로 안 풀리면,", "그림으로."],
    body: [
      { text: "식만 봐서는 감이 오지 않을 때, ", emphasis: "그래프를 함께 요청해 보세요." },
      { text: "꼭짓점과 대칭축을 눈으로 짚으며 ", emphasis: "식이 나타내는 모양을 이해해요." },
    ],
    points: ["설명과 그림을 한 화면에서", "그래프·지도·도형·흐름도"],
  },
  {
    key: "quiz", label: "직접 확인하기", title: ["알 것 같다면,", "한 문제."],
    body: [
      { text: "방금 배운 내용으로 ", emphasis: "확인 문제를 직접 풀어봐요." },
      { text: "막히면 힌트를 열어 다시 생각해 보고, ", emphasis: "채점과 풀이로 이해를 점검해요." },
    ],
    points: ["필요한 만큼 단계별 힌트", "바로 확인하는 채점과 풀이"],
    video: videos.quiz, phoneVideo: videos.phoneQuiz,
  },
  {
    key: "review", label: "다시 꺼내 보기", title: ["좋은 설명은,", "내 북마크에."],
    body: [
      { text: "다시 보고 싶은 설명은 ", emphasis: "북마크에 저장해 두세요." },
      { text: "복습할 때 과목·단원별로 찾아보고, ", emphasis: "그림이 담긴 PDF로도 꺼내 봐요." },
    ],
    points: ["과목·단원별 정리와 검색", "북마크와 PDF로 복습"],
    video: videos.bookmark, phoneVideo: videos.phoneBookmark,
  },
];

const brandFilm: LandingVideo = {
  src: "/images/learncraft-logo-animation.mp4",
  poster: "/images/learncraft-logo-animation-poster.webp",
  width: 1280, height: 720,
  label: "LearnCraft",
  description: "학습 화면에서 사용하는 움직이는 LearnCraft 연필과 노트 로고",
};

const journeyPreview = [
  { title: "단원 선택", description: "내 학년과 과목에서 시작" },
  { title: "질문", description: "모르는 부분을 내 말로" },
  { title: "그림으로 이해", description: "그림과 쉬운 설명으로" },
  { title: "확인 문제", description: "이해했는지 직접 확인" },
  { title: "복습", description: "저장한 설명 다시 보기" },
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
  const sectionRef = useRef<HTMLElement>(null);

  function beginWalkthrough() {
    const section = sectionRef.current;
    if (!section) return;
    const pinned = section.querySelector<HTMLElement>("[data-horizontal-story]");
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (pinned && getComputedStyle(pinned).display !== "none") {
      // Use the same first-scene position as the horizontal navigation; the
      // document's scroll padding must not leave the track between two scenes.
      const top = pinned.getBoundingClientRect().top + window.scrollY;
      const travel = pinned.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + .1 / steps.length * travel, behavior });
    } else {
      const firstStep = section.querySelector<HTMLElement>(`.${styles.stackedStep}`);
      if (!firstStep) return;
      const offset = window.matchMedia("(max-width: 639px)").matches ? 64 : 92;
      window.scrollTo({ top: firstStep.getBoundingClientRect().top + window.scrollY - offset, behavior });
    }
  }

  return (
    <section ref={sectionRef} id="how-it-works" aria-labelledby="story-title" className={styles.storySection}>
      <div className={cn(styles.shell, styles.storyIntroduction)} data-study-introduction>
        <div className={styles.storyOpening}>
          <Reveal className={styles.storyOpeningCopy}>
            <p className={styles.eyebrow}>나에게 맞는 공부의 순서</p>
            <h2 id="story-title" className={styles.storyOpeningTitle}>
              답을 듣는 데서,<br /><span>이해를 확인하는 데까지.</span>
            </h2>
            <p className={styles.storyOpeningDescription}>
              오늘 배우는 단원에서 궁금한 것을 묻고,<br className="hidden sm:block" />{" "}
              어려우면 그림과 쉬운 설명으로 다시 이해해요.
              <span>문제로 확인하고, 저장한 설명으로 복습까지.</span>
            </p>
            <button type="button" className={styles.storyBegin} onClick={beginWalkthrough}>
              내 공부가 이어지는 과정 <ArrowDown size={18} aria-hidden="true" />
            </button>
          </Reveal>
          <Reveal className={styles.storyBrand} delay={160}>
            <AppVideo video={brandFilm} showControls={false} className={styles.storyBrandFilm} />
            <p className={styles.storyBrandCaption}>내 교과서와 학년에 맞춘 AI 튜터</p>
          </Reveal>
        </div>
        <Reveal className={styles.storyJourneyPreview} delay={250}>
          <ol className={styles.storyPreviewSteps} aria-label="이어지는 다섯 단계 학습 과정">
            {journeyPreview.map((step, index) => (
              <li key={step.title} style={{ "--step-delay": `${index * 160}ms` } as CSSProperties}>
                <span className={styles.storyPreviewNumber}>0{index + 1}</span>
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      <PinnedStory />
      <StackedStory />
    </section>
  );
}
