"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookMarked,
  BookOpenText,
  Camera,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  Eye,
  FileDown,
  Lightbulb,
  ListTree,
  NotebookPen,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { InlineMarkdown, Markdown } from "@/components/ui/markdown";
import {
  LANDING_QUESTION,
  LANDING_QUIZ_MARKDOWN,
  LANDING_VERTEX_GRAPH,
  landingLevelFollowUps,
  landingLevels,
  notebookPreviewBySubject,
  unitVocabularyItems,
  type LandingFollowUpId,
  type LandingLevel,
} from "./landing-data";
import { PenCallout, SlidingTabs } from "./interactive-primitives";
import styles from "./landing.module.css";

const chapters = [
  {
    id: "textbook",
    num: "01",
    moment: "MOMENT 01 · 수업 직후",
    routeLabel: "LearnCraft · 단원 선택 & 단원 어휘",
    callout: "시험 범위 밖 개념은 미리 알려 줘요",
    title: "수업 시간에 놓친 부분,\n교과서 목차 그대로 열어요.",
    body: "학년·과목·단원을 고르면 핵심 노트와 평가 포인트, 다루지 않는 범위까지 한눈에 열려요. 헷갈리는 용어는 단원 어휘를 눌러 현재 단원 맥락으로 바로 확인합니다.",
    chips: ["교과서 목차", "다루지 않는 범위", "단원 어휘 4단계"],
  },
  {
    id: "level",
    num: "02",
    moment: "MOMENT 02 · 혼자 공부할 때",
    routeLabel: "LearnCraft · 4단계 수준 맞춤 튜터",
    callout: "버튼 하나로 설명 깊이가 바로 바뀌어요",
    title: "처음 배우는 날엔 천천히,\n시험 전날엔 빠르게.",
    body: "‘빠른 요약 · 개념부터 · 문제 적용 · 원리 탐구’ 중 지금 나에게 맞는 방식을 고르고, 답을 본 뒤에는 ‘더 쉽게 · 더 깊게 · 풀이 보기’로 끊기지 않고 이어서 물어봐요.",
    chips: ["답변 방식 4단계", "더 쉽게 · 더 깊게", "자동 포물선 그래프"],
  },
  {
    id: "quiz",
    num: "03",
    moment: "MOMENT 03 · 진짜 아는지 확인할 때",
    routeLabel: "LearnCraft · 확인 문제 & 풀이 사진 진단",
    callout: "정답을 바로 보여 주지 않고 힌트부터 줘요",
    title: "답을 베끼는 대신,\n직접 풀어 내 것으로 만들어요.",
    body: "확인 문제는 정답을 숨겨 두고 단계별 힌트와 즉각 채점으로 이해도를 점검해요. 노트에 직접 푼 풀이도 사진으로 찍어 올리면 어디서 틀렸는지 짚어 줍니다.",
    chips: ["단계별 힌트", "내 답 즉시 채점", "풀이 사진 촬영 진단"],
  },
  {
    id: "review",
    num: "04",
    moment: "MOMENT 04 · 시험 일주일 전",
    routeLabel: "LearnCraft · 학습 북마크 & 오답 기록",
    callout: "틀린 문제도 다시 맞히면 ‘해결함’으로 바뀌어요",
    title: "오늘 이해한 건 저장하고,\n시험 전에 단원별로 다시.",
    body: "흩어지는 채팅이 아니라 과목·단원별 학습 북마크와 오답 기록이 쌓여요. 그림까지 담긴 답변은 PDF로 저장하고, 성찰을 적으면 나만 보는 AI 학습 분석도 받을 수 있어요.",
    chips: ["과목·단원 목차", "오답 복습 → 해결함", "PDF 저장 · AI 성찰"],
  },
] as const;

const followUpIcons: Record<LandingFollowUpId, LucideIcon> = {
  EASIER: Lightbulb,
  DEEPER: ListTree,
  REVEAL: Eye,
};

function ChapterTextbookPanel() {
  const [termIndex, setTermIndex] = useState(0);
  const active = unitVocabularyItems[termIndex];

  return (
    <div className="grid gap-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-[.78rem] font-bold text-ink-3">
        {["1학년", "공통수학1", "Ⅱ. 방정식과 부등식"].map((item) => (
          <li key={item} className="flex items-center gap-1.5">
            <span className="rounded-[9px] bg-surface-2 px-2.5 py-1">{item}</span>
            <ChevronRight size={13} className="text-ink-5" aria-hidden="true" />
          </li>
        ))}
        <li className="rounded-[9px] bg-brand-soft px-2.5 py-1 text-brand-dark">이차방정식과 이차함수</li>
      </ol>

      <div className="rounded-[14px] border border-line bg-surface-2/60 p-4">
        <p className="flex items-center gap-2 text-[.82rem] font-extrabold text-ink">
          <BookOpenText size={16} className="text-brand" aria-hidden="true" /> 단원 핵심 노트
        </p>
        <p className="font-learning mt-1.5 text-[.92rem] leading-7 text-ink-2">
          이차함수의 그래프와 x축의 위치 관계를 판별식의 부호와 연결해 판단해요.
        </p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-[14px] border border-line bg-surface p-3.5">
          <p className="flex items-center gap-1.5 text-[.8rem] font-extrabold text-ink">
            <ClipboardCheck size={15} className="text-ok" aria-hidden="true" /> 평가 포인트
          </p>
          <p className="mt-1.5 text-[.82rem] leading-6 text-ink-3">
            교점의 개수를 판별식 부호와 연결해 설명할 수 있나요?
          </p>
        </div>
        <div className="rounded-[14px] border border-warn/25 bg-[var(--warn-page)]/60 p-3.5">
          <p className="flex items-center gap-1.5 text-[.8rem] font-extrabold text-warn">
            <CircleAlert size={15} aria-hidden="true" /> 이 단원에서 다루지 않는 범위
          </p>
          <p className="mt-1.5 text-[.82rem] leading-6 text-ink-2">
            미분을 이용한 최댓값·최솟값은 이후 과목에서 배워요.
          </p>
        </div>
      </div>

      <div className="rounded-[16px] border border-dashed border-brand/30 bg-brand-page/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[.78rem] font-extrabold text-brand-dark">단원 어휘 · 직접 눌러 보세요</p>
          <span className="text-[.7rem] font-semibold text-ink-4">현재 단원 맥락 풀이</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="단원 어휘 체험">
          {unitVocabularyItems.map((item, idx) => {
            const selected = idx === termIndex;
            return (
              <button
                key={item.term}
                type="button"
                aria-pressed={selected}
                onClick={() => setTermIndex(idx)}
                className={`min-h-8 cursor-pointer rounded-full px-3.5 py-1 text-[.8rem] font-bold transition-all ${
                  selected
                    ? "bg-brand text-white shadow-[0_6px_16px_rgba(104,71,232,0.35)]"
                    : "border border-line bg-surface text-ink-3 hover:border-brand/30 hover:text-ink"
                }`}
              >
                {item.term}
              </button>
            );
          })}
        </div>
        <div key={active.term} className="app-enter mt-3 rounded-[12px] bg-surface px-4 py-3 shadow-xs">
          <p className="font-learning text-[.9rem] leading-7 text-ink-2">
            <strong className="text-ink">{active.term}</strong> · <InlineMarkdown>{active.meaning}</InlineMarkdown>
          </p>
          <p className="mt-1 text-[.8rem] leading-6 text-ink-3">
            <InlineMarkdown>{active.example}</InlineMarkdown>
          </p>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["예문으로 익히기", "비슷한 말과 비교", "기억에 남게 정리", "어휘 확인 문제"].map((act) => (
            <span
              key={act}
              className="rounded-[8px] border border-brand/15 bg-surface/85 px-2.5 py-1 text-[.7rem] font-semibold text-brand-dark"
            >
              {act}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChapterLevelPanel() {
  const [level, setLevel] = useState<LandingLevel>("FOUNDATION");
  const [followUp, setFollowUp] = useState<LandingFollowUpId | null>(null);

  const active = landingLevels.find((item) => item.level === level) ?? landingLevels[1];
  const activeFollow = followUp ? landingLevelFollowUps.find((f) => f.id === followUp) : null;

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[13px] border border-line bg-surface-2/80 px-4 py-3">
        <div>
          <span className="block text-[.68rem] font-extrabold tracking-[.08em] text-ink-4">학생 질문</span>
          <div className="mt-0.5 text-[.9rem] font-bold text-ink">
            <InlineMarkdown>{LANDING_QUESTION}</InlineMarkdown>
          </div>
        </div>
      </div>

      <SlidingTabs
        ariaLabel="4단계 답변 방식 전환"
        activeId={level}
        onSelect={(next) => {
          setLevel(next);
          setFollowUp(null);
        }}
        items={landingLevels.map((item) => ({ id: item.level, label: item.label }))}
      />

      <div key={active.level} className="app-enter rounded-[14px] border border-line bg-surface p-4">
        <p className="text-[.74rem] font-extrabold text-brand">
          {active.label} · {active.when}
        </p>
        <div className="mt-2">
          <Markdown textSize="small">{active.answer}</Markdown>
        </div>
        {active.level !== "SUMMARY" && (
          <div className="mt-3">
            <Markdown textSize="small">{LANDING_VERTEX_GRAPH}</Markdown>
          </div>
        )}
      </div>

      <div>
        <p className="mb-2 text-[.72rem] font-extrabold tracking-[.06em] text-ink-4">답을 본 뒤 이어서 눌러 보세요</p>
        <div className="grid grid-cols-3 gap-2">
          {landingLevelFollowUps.map((item) => {
            const Icon = followUpIcons[item.id];
            const selected = followUp === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFollowUp(selected ? null : item.id)}
                className={`flex cursor-pointer items-center gap-2 rounded-[11px] border px-3 py-2 text-left text-[.8rem] font-bold transition-all ${
                  selected
                    ? "border-brand bg-brand-soft text-brand-dark shadow-xs"
                    : "border-line bg-surface text-ink-2 hover:border-brand/30"
                }`}
              >
                <Icon size={15} className="shrink-0 text-brand" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
        {activeFollow && (
          <div key={activeFollow.id} className="app-enter mt-3 rounded-[13px] border border-brand/20 bg-brand-page/70 p-4">
            <Markdown textSize="small">{activeFollow.markdown}</Markdown>
          </div>
        )}
      </div>
    </div>
  );
}

const burstCoords = [
  { tx: "-44px", ty: "-34px", bg: "#6847e8" },
  { tx: "42px", ty: "-38px", bg: "#14b8a6" },
  { tx: "-58px", ty: "8px", bg: "#38bdf8" },
  { tx: "56px", ty: "12px", bg: "#f59e0b" },
  { tx: "-22px", ty: "-54px", bg: "#ec4899" },
  { tx: "24px", ty: "-52px", bg: "#6847e8" },
];

function ChapterQuizPanel() {
  const [burstKey, setBurstKey] = useState(0);
  const quizHostRef = useRef<HTMLDivElement>(null);

  function handleQuizInteraction() {
    window.setTimeout(() => {
      const text = quizHostRef.current?.textContent ?? "";
      if (text.includes("정답이에요!")) {
        setBurstKey((k) => k + 1);
      }
    }, 60);
  }

  return (
    <div className="grid gap-4">
      <div
        ref={quizHostRef}
        onClick={handleQuizInteraction}
        className="relative rounded-[14px] border border-line bg-surface p-4"
      >
        {burstKey > 0 && (
          <span key={burstKey} className="pointer-events-none absolute left-1/2 top-1/2 z-20" aria-hidden="true">
            {burstCoords.map((pt, idx) => (
              <span
                key={idx}
                className={styles.particle}
                style={
                  {
                    background: pt.bg,
                    "--tx": pt.tx,
                    "--ty": pt.ty,
                  } as React.CSSProperties
                }
              />
            ))}
          </span>
        )}
        <p className="mb-2 text-[.74rem] font-extrabold text-brand">직접 골라 보고 ‘정답 확인’을 눌러 보세요</p>
        <Markdown textSize="small">{LANDING_QUIZ_MARKDOWN}</Markdown>
      </div>

      <div className="flex items-start gap-3 rounded-[14px] border border-dashed border-brand/30 bg-brand-page/75 px-4 py-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand text-white">
          <Camera size={17} aria-hidden="true" />
        </span>
        <div>
          <p className="text-[.86rem] font-bold text-ink">노트에 푼 풀이도 사진 찍어 바로 질문해요</p>
          <p className="mt-0.5 text-[.8rem] leading-6 text-ink-3">
            막힌 풀이를 카메라로 찍어 올리고 “어디서 틀렸는지 찾아 줘”라고 보내면 과정의 빈틈을 짚어 줘요.
          </p>
        </div>
      </div>
    </div>
  );
}

function ChapterReviewPanel() {
  const subjects = Object.keys(notebookPreviewBySubject);
  const [subject, setSubject] = useState(subjects[0]);
  const [resolved, setResolved] = useState(false);
  const [confidence, setConfidence] = useState(4);

  const data = notebookPreviewBySubject[subject];
  const confidenceLabels = ["", "아직 어려워요", "도움이 필요해요", "조금 알겠어요", "혼자 풀 수 있어요", "설명할 수 있어요"];

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SlidingTabs
          ariaLabel="과목별 북마크 미리 보기"
          activeId={subject}
          onSelect={(next) => {
            setSubject(next);
            setResolved(false);
          }}
          items={subjects.map((s) => ({ id: s, label: `${s} (${notebookPreviewBySubject[s].count})` }))}
        />
        <span className="inline-flex items-center gap-1 rounded-[9px] border border-line bg-surface-2 px-2.5 py-1 text-[.72rem] font-bold text-ink-3">
          <FileDown size={13} aria-hidden="true" /> PDF 저장
        </span>
      </div>

      {/* 저장한 북마크 카드 */}
      <div key={subject} className="app-enter grid gap-3">
        <div className="rounded-[14px] border border-line bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[.7rem] font-bold text-brand-dark">
              {data.bookmarkTag}
            </span>
            <BookMarked size={16} className="text-brand" aria-hidden="true" />
          </div>
          <p className="font-learning mt-2 text-[.98rem] font-bold text-ink">{data.bookmarkTitle}</p>
          <p className="mt-1 text-[.78rem] text-ink-4">
            {subject} · {data.bookmarkUnit}
          </p>
        </div>

        {/* 인터랙티브 오답 기록 해결 토글 */}
        <div className="rounded-[14px] border border-line bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--warn-page)] px-2.5 py-0.5 text-[.7rem] font-bold text-warn">
              <NotebookPen size={12} aria-hidden="true" /> 오답 기록
            </span>
            <button
              type="button"
              onClick={() => setResolved((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[.74rem] font-extrabold transition-all ${
                resolved
                  ? "border-ok/30 bg-[var(--ok-page)] text-ok"
                  : "border-warn/30 bg-[var(--warn-page)] text-warn hover:border-ok/40"
              }`}
            >
              {resolved ? (
                <>
                  <CheckCircle2 size={13} aria-hidden="true" /> 다시 풀어서 해결함
                </>
              ) : (
                <>
                  복습 필요 <ArrowRight size={12} aria-hidden="true" /> 눌러서 해결 표시
                </>
              )}
            </button>
          </div>
          <p className="font-learning mt-2 text-[.92rem] font-semibold text-ink">{data.mistakePrompt}</p>
          <p className="mt-1 text-[.79rem] text-ink-3">
            <strong className="text-ink-2">막힌 이유</strong> · {data.mistakeReason}
          </p>
        </div>

        {/* 인터랙티브 학습 성찰 이해도 바 */}
        <div className="rounded-[14px] border border-brand/20 bg-brand-page/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[.78rem] font-extrabold text-brand-dark">
              <Sprout size={15} aria-hidden="true" /> 스스로 느낀 이해도 · 눌러서 조절해 보세요
            </span>
            <span className="text-[.78rem] font-bold text-brand-dark">
              {confidence}/5 · {confidenceLabels[confidence]}
            </span>
          </div>
          <div className="mt-2.5 flex gap-1.5" role="group" aria-label="이해도 단계 선택">
            {[1, 2, 3, 4, 5].map((step) => (
              <button
                key={step}
                type="button"
                aria-label={`이해도 ${step}단계`}
                aria-pressed={step <= confidence}
                onClick={() => setConfidence(step)}
                className={`h-3 flex-1 cursor-pointer rounded-full transition-all ${
                  step <= confidence ? "bg-brand" : "bg-surface"
                }`}
              />
            ))}
          </div>
          <p className="mt-2.5 text-[.8rem] leading-6 text-ink-2">
            <strong className="text-ink">내 성찰 메모</strong> · {data.reflectionNote}
          </p>
        </div>
      </div>
    </div>
  );
}

function ActiveChapterWorkspace({ index }: { index: number }) {
  if (index === 0) return <ChapterTextbookPanel />;
  if (index === 1) return <ChapterLevelPanel />;
  if (index === 2) return <ChapterQuizPanel />;
  return <ChapterReviewPanel />;
}

/**
 * schoolboard.cc의 시간축 스크롤텔링 구조를 LearnCraft의 4단계 학습 여정으로 재구성:
 * - 데스크톱: 좌측 4개 챕터 스크롤/클릭 ↔ 우측 Sticky 인터랙티브 앱 프레임 + SVG 펜 첨삭 콜아웃
 * - 모바일: 각 챕터 바로 아래에 인터랙티브 워크스페이스를 자연스럽게 배치
 */
export function StoryScrollytelling() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      if (window.innerWidth < 1024) return;
      const anchor = window.innerHeight * 0.48;
      let next = 0;
      stepRefs.current.forEach((el, idx) => {
        if (el && el.getBoundingClientRect().top < anchor) next = idx;
      });
      setActiveIndex(next);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(pick);
    };
    raf = window.requestAnimationFrame(pick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeChapter = chapters[activeIndex];

  return (
    <section id="story" className="mx-auto max-w-[1220px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-[44rem]">
        <p className="text-[.78rem] font-extrabold tracking-[.1em] text-brand">
          03 / HOW LEARNCRAFT WORKS
        </p>
        <h2 className="font-learning mt-3 text-[2.05rem] font-bold leading-[1.26] tracking-[-0.048em] text-ink sm:text-[3rem]">
          막히는 순간부터,
          <br />내 것이 될 때까지.
        </h2>
        <p className="mt-4 text-[1rem] leading-8 text-ink-3 sm:text-[1.06rem]">
          스크롤을 내리며 네 단계를 따라가 보세요. 오른쪽 화면의 버튼과 문제도 실제로 눌러 체험할 수 있어요.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
        {/* 좌측: 4개 학습 챕터 */}
        <ol className="grid gap-12 lg:gap-0">
          {chapters.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li
                key={chapter.id}
                id={chapter.id}
                ref={(node) => {
                  stepRefs.current[idx] = node;
                }}
                onClick={() => setActiveIndex(idx)}
                className={`${styles.storyStep} scroll-mt-28 lg:flex lg:min-h-[68vh] lg:cursor-pointer lg:flex-col lg:justify-center lg:py-10 ${
                  isActive ? "lg:opacity-100" : "lg:opacity-35 lg:hover:opacity-70"
                }`}
              >
                <span className={`${styles.storyNum} ${isActive ? "text-brand" : "text-[#d9ddf0]"}`}>
                  {chapter.num}
                </span>
                <p className="mt-3 text-[.74rem] font-extrabold tracking-[.1em] text-brand">{chapter.moment}</p>
                <h3 className="font-learning mt-2.5 whitespace-pre-line text-[1.55rem] font-bold leading-[1.34] tracking-[-0.04em] text-ink sm:text-[1.95rem]">
                  {chapter.title}
                </h3>
                <p className="mt-3.5 max-w-[29rem] text-[.96rem] leading-8 text-ink-3">{chapter.body}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {chapter.chips.map((chip) => (
                    <span
                      key={chip}
                      className={`rounded-full border px-3 py-1 text-[.76rem] font-bold ${
                        isActive
                          ? "border-brand/25 bg-brand-soft text-brand-dark"
                          : "border-line bg-surface text-ink-3"
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                {/* 모바일에서는 각 단계 바로 아래에 실제 인터랙티브 패널 표시 */}
                <div className="mt-6 rounded-[20px] border border-line bg-surface p-4 shadow-[var(--lift-2)] lg:hidden">
                  <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5 text-[.72rem] font-bold text-ink-4">
                    <span>{chapter.routeLabel}</span>
                    <span className="text-brand">{chapter.num} / 04</span>
                  </div>
                  <ActiveChapterWorkspace index={idx} />
                </div>
              </li>
            );
          })}
        </ol>

        {/* 우측: 데스크톱 전용 Sticky 인터랙티브 LearnCraft 창 */}
        <div className={`${styles.storyFrameStage} hidden lg:sticky lg:top-24 lg:block`}>
          <div className="overflow-hidden rounded-[24px] border border-line bg-surface shadow-[0_36px_84px_-34px_rgba(32,30,90,0.24)] ring-1 ring-white/80">
            {/* 창 상단 크롬 바 */}
            <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/90 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#ef6b6b]" />
                <span className="size-2.5 rounded-full bg-[#f5b942]" />
                <span className="size-2.5 rounded-full bg-[#3ec985]" />
                <span className="ml-2 text-[.76rem] font-bold text-ink-3">{activeChapter.routeLabel}</span>
              </div>
              <div className="flex items-center gap-1">
                {chapters.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`${c.num}단계 보기`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      idx === activeIndex ? "w-7 bg-brand" : "w-2 bg-ink/20 hover:bg-brand/45"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 상단 SVG 펜 첨삭 콜아웃 */}
            <div className="flex items-center justify-between border-b border-line/70 bg-brand-page/45 px-5 py-2.5">
              <PenCallout key={activeChapter.id} text={activeChapter.callout} active tone={activeIndex === 2 ? "coral" : "brand"} />
              <span className="figure text-[.76rem] font-bold text-ink-4">{activeChapter.num} / 04</span>
            </div>

            {/* 실제 인터랙티브 패널 */}
            <div key={activeChapter.id} className={`${styles.storyPanelActive} max-h-[calc(100vh-11rem)] overflow-y-auto p-6 scrollbar-subtle`}>
              <ActiveChapterWorkspace index={activeIndex} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
