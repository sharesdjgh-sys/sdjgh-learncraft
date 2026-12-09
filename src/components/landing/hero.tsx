"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpenText, ChartSpline, Check, Lightbulb, MousePointer2 } from "lucide-react";
import { SmartCampusSso } from "@/components/auth/smart-campus-sso";
import { cn } from "@/lib/utils";
import { DeviceFrame } from "./app-screen";
import { AppVideo } from "./app-video";
import { videos } from "./landing-data";
import { useScrollProgress } from "./scroll-kit";
import styles from "./landing.module.css";

const scenes = [
  { label: "그림으로 보고 싶어", icon: ChartSpline, question: "이차함수, 그래프로 설명해 줘.", caption: "질문하면, 풀이 옆에 그래프가 함께 그려져요.", desktop: videos.askDesktop, phone: videos.askPhone },
  { label: "더 쉽게 알고 싶어", icon: Lightbulb, question: "아직 어려워. 더 쉽게 설명해 줘.", caption: "‘더 쉽게 설명’을 누르면 비유로 다시 풀어 줘요.", desktop: videos.easier, phone: videos.phoneEasier },
  { label: "직접 풀어보고 싶어", icon: Check, question: "내가 이해했는지 문제로 확인할래.", caption: "확인 문제를 풀고, 힌트와 채점으로 점검해요.", desktop: videos.quiz, phone: videos.phoneQuiz },
];

export function Hero() {
  const [selected, setSelected] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const scene = scenes[selected];
  useScrollProgress(stageRef, (progress) => {
    stageRef.current?.style.setProperty("--tilt", Math.max(0, 1 - progress * 3).toFixed(4));
  }, "pass");

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={cn(styles.shell, styles.heroGrid)}>
        <div className={styles.heroCopy}>
          <p className={cn(styles.heroIn, styles.schoolTag)}>
            <BookOpenText size={15} aria-hidden="true" /> 서대전여고 학생을 위한 AI 튜터
          </p>
          <h1 id="hero-title" className={cn(styles.heroIn, styles.heroTitle)}>
            막힌 순간을,<br />
            <span className={styles.heroHighlight}>이해하는 순간으로.</span>
          </h1>
          <p className={cn(styles.heroIn, styles.heroDescription)}>
            우리 학교 교과서를 기준으로,<br />
            내 눈높이에 맞춰 설명하는 <strong>LearnCraft.</strong>
          </p>
          <p className={styles.heroSubcopy}>묻고, 그림으로 이해하고, 문제로 확인해요.</p>
          <div className={styles.heroActions}>
            <Link href="/login" className={styles.primaryCta}>
              학교 계정으로 시작하기 <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#how-it-works" className={styles.textLink}>
              어떻게 공부하나요? <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.ssoSlot}><SmartCampusSso /></div>
          <div className={styles.heroFootnote}>
            <span><Check size={14} aria-hidden="true" /> 교과서 단원에 맞춰</span>
            <span><Check size={14} aria-hidden="true" /> 나에게 맞는 설명으로</span>
          </div>
        </div>

        <div ref={stageRef} className={cn(styles.heroStage, styles.heroIn)}>
          <div className={styles.demoLabel}>
            <span className={styles.demoBadge}>실제 사용 장면</span>
            <span><MousePointer2 size={13} aria-hidden="true" /> 궁금한 상황을 골라 보세요</span>
          </div>
          <div className={styles.sceneTabs} role="group" aria-label="보고 싶은 학습 장면">
            {scenes.map(({ label, icon: Icon }, index) => (
              <button type="button" key={label} aria-pressed={selected === index} aria-controls="hero-demo"
                className={cn(styles.sceneTab, selected === index && styles.sceneTabActive)}
                onClick={() => setSelected(index)}>
                <Icon size={15} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <div id="hero-demo" className={styles.heroTilt}>
            <div className={styles.questionBubble}>
              <span className={styles.questionAvatar} aria-hidden="true">나</span>
              <p aria-live="polite">{scene.question}</p>
              <span className={styles.questionArrow} aria-hidden="true"><ArrowRight size={16} /></span>
            </div>
            <DeviceFrame label={scene.desktop.label} className="hidden sm:block">
              <AppVideo key={scene.desktop.src} video={scene.desktop} />
            </DeviceFrame>
            <DeviceFrame variant="phone" className="mx-auto max-w-[280px] sm:hidden">
              <AppVideo key={scene.phone.src} video={scene.phone} />
            </DeviceFrame>
          </div>
          <div className={styles.demoCaption} aria-live="polite">
            <span className={styles.liveDot} aria-hidden="true" />
            <span>{scene.caption}</span>
            <span className={styles.demoCount}>0{selected + 1} / 03</span>
          </div>
        </div>
      </div>
      <div className={cn(styles.shell, styles.heroBottom)}>
        <span>답을 듣는 데서 끝나지 않도록.</span>
        <a href="#how-it-works">나만의 공부 흐름 발견하기 <ArrowDown size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
