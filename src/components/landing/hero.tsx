"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Cloud, X } from "lucide-react";
import { SmartCampusSso } from "@/components/auth/smart-campus-sso";
import example from "@/data/landing-answer-example.json";
import { cn } from "@/lib/utils";
import shared from "./landing.module.css";
import styles from "./hero-concept.module.css";

// Preserve the captured question in the source record; simplify its displayed typography.
const displayQuestion = example.question.replace(/[「」]/g, "");

const OriginalAnswer = dynamic(() => import("@/components/ui/markdown").then(module => module.Markdown), {
  loading: () => <p>답변을 불러오고 있어요.</p>,
});

export function Hero() {
  const [mobileAnswer, setMobileAnswer] = useState<"general" | "learncraft">("learncraft");
  const [originalOpen, setOriginalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const aurora = auroraRef.current;
    if (!aurora) return;
    let visible = false;
    const syncMotion = () => aurora.toggleAttribute("data-active", visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    observer.observe(aurora);
    document.addEventListener("visibilitychange", syncMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, []);
  useEffect(() => {
    if (!originalOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = previous; };
  }, [originalOpen]);
  function openOriginal() {
    setOriginalOpen(true);
    dialogRef.current?.showModal();
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div ref={auroraRef} className={styles.aurora} aria-hidden="true"><div className={styles.auroraRibbons} /></div>
      <div className={cn(shared.shell, styles.layout)}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span aria-hidden="true" />우리 학교에서 배우는 AI, LearnCraft</p>
          <h1 id="hero-title" className={styles.title}>
            <span>같은 질문에도,</span>
            <span><span className={styles.marked}>설명은<svg viewBox="0 0 220 16" fill="none" aria-hidden="true"><path d="M4 10Q108 0 216 7M16 15Q104 8 199 13" pathLength="1" /></svg></span></span>
            <span>달라집니다.</span>
          </h1>
          <p className={styles.description}>작품 속 상황을 따라가며,<br /><strong>낯선 개념을 내 말로 이해해요.</strong></p>
          <a href="#why-learncraft" className={styles.storyLink}>어떤 차이가 있는지 살펴보세요<span><ArrowDown size={19} aria-hidden="true" /></span></a>
          <div className={styles.ssoSlot}><SmartCampusSso /></div>
        </div>
        <figure className={styles.comparisonScene} aria-label="같은 국어 질문에 대한 일반 AI와 LearnCraft의 실제 답변 발췌">
          <div className={styles.question}>
            <span className={styles.questionLabel}>국어 · 같은 작품, 같은 질문</span>
            <p>{displayQuestion}</p><ArrowUpRight size={21} aria-hidden="true" />
          </div>
          <div className={styles.mobileSwitch} aria-label="살펴볼 실제 답변 선택">
            <button type="button" aria-pressed={mobileAnswer === "general"} onClick={() => setMobileAnswer("general")}>AI에게 물었을 때</button>
            <button type="button" aria-pressed={mobileAnswer === "learncraft"} onClick={() => setMobileAnswer("learncraft")}>LearnCraft로 배울 때</button>
          </div>
          <div className={styles.answers}>
            <article className={styles.generalAnswer} data-active={mobileAnswer === "general"}>
              <header className={styles.answerHeader}><h2>AI에게 물었을 때</h2><span>실제 답변 발췌</span></header>
              <p className={styles.answerContext}>질문만 입력한 답변</p>
              <div className={styles.generalBody}>
                <p className={styles.excerptTitle}>이리가 상징하는 것</p>
                <blockquote className={styles.literaryQuote}>이강백의 희곡 「파수꾼」에서 이리는 실제로 존재하지 않는 허구적 존재로, 권력자가 지배 체제를 유지하기 위해 인위적으로 만들어낸 가상의 위협(공포의 대상)을 상징합니다.</blockquote>
                <p className={styles.quoteFollowing}>이어서 권력 유지의 수단, 허위와 기만,<br />당대 현실에 대한 우의를 설명해요.</p>
              </div>
              <p className={styles.answerSummary}>상징의 의미와 시대적 배경</p>
            </article>
            <article className={styles.learncraftAnswer} data-active={mobileAnswer === "learncraft"}>
              <header className={styles.answerHeader}><h2>LearnCraft로 배울 때<span className={styles.brandDot} aria-hidden="true" /></h2><span>실제 답변 발췌</span></header>
              <p className={styles.answerContext}>1학년 · 공통국어 1 · 개념부터</p>
              <div className={styles.ourBody}>
                <p className={styles.storyExcerpt}>마을의 촌장은 <strong className={styles.sweep}>이리가 없다는 진실</strong>을 이미 알고 있으면서도 계속해서 이리의 존재를 믿게 만들어요.</p>
                <div className={styles.symbolScene} aria-label="촌장이 이리라는 가상의 공포를 이용해 마을 사람들을 통제하는 관계. 흰 구름은 숨겨진 진실.">
                  <div className={styles.symbolRow}>
                    <div className={styles.symbolNode}><strong>촌장</strong><small>지배 권력</small></div>
                    <ArrowRight size={16} className={styles.symbolArrow} aria-hidden="true" />
                    <div className={styles.symbolFear}><strong>이리</strong><small>가상의 공포</small></div>
                    <ArrowRight size={16} className={styles.symbolArrow} aria-hidden="true" />
                    <div className={styles.symbolNode}><strong>마을 사람들</strong><small>통제 대상</small></div>
                  </div>
                  <div className={styles.symbolTruth}><Cloud size={22} aria-hidden="true" /><span><strong>흰 구름</strong>은 은폐된 진실</span></div>
                </div>
                <div className={styles.checkPreview}><span><Check size={14} aria-hidden="true" />확인 질문</span><p>파수꾼 다가 실제로 목격한,<br />‘진실’을 상징하는 소재는 무엇일까요?</p></div>
              </div>
              <p className={styles.answerSummary}>작품 속 상황 → 관계도 → 이해 확인</p>
            </article>
          </div>
          <figcaption className={styles.evidenceCaption}><span>실제 답변 일부를 발췌해 재구성했어요.</span><button type="button" onClick={openOriginal}>전체 답변 · 비교 조건<ArrowRight size={13} aria-hidden="true" /></button></figcaption>
        </figure>
      </div>
      <div className={cn(shared.shell, styles.footer)}><span>질문 하나가, 나의 이해가 되는 곳.</span><a href="#why-learncraft">LearnCraft의 이야기를 이어서<ArrowDown size={14} aria-hidden="true" /></a></div>
      <dialog ref={dialogRef} className={styles.originalDialog} aria-labelledby="original-answer-title" onClose={() => setOriginalOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className={styles.dialogPanel}>
          <header className={styles.dialogHeader}><div><p>같은 질문, 실제 응답 기록</p><h2 id="original-answer-title">{displayQuestion}</h2></div><button type="button" onClick={() => dialogRef.current?.close()} aria-label="전체 답변 닫기"><X size={22} /></button></header>
          <div className={styles.originalScroll}>
            <p className={styles.methodNote}>{example.date}에 각 서비스의 새 대화에서 같은 질문을 한 번씩 입력한 결과예요. LearnCraft는 기본 화면의 ‘개념부터’ 설정과 선택한 단원 정보를 반영했어요. 첫 화면의 관계도와 확인 질문은 실제 응답을 발췌·축약해 재구성했어요. 아래는 화면 서식만 정리한 두 답변의 전체 내용이에요.</p>
            <div className={styles.originalColumns}>
              <article><h3>AI에게 물었을 때</h3><p className={styles.conditions}>{example.general.conditions}</p>{originalOpen && <OriginalAnswer>{example.general.response}</OriginalAnswer>}</article>
              <article><h3>LearnCraft로 배울 때</h3><p className={styles.conditions}>{example.learncraft.conditions}</p>{originalOpen && <OriginalAnswer>{example.learncraft.response}</OriginalAnswer>}</article>
            </div>
            <p className={styles.methodNote}>한 질문에 대한 사례이며 답변은 모드·설정·대화 맥락에 따라 달라질 수 있어요. 일반 AI도 작품 해석과 시각 자료, 연습 문제를 제공할 수 있어요. 이 사례는 국어 지식의 유무나 정답률을 비교한 것이 아니에요.</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
