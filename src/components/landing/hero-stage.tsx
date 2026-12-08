"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { ArrowDown, BookOpenText, CheckCircle2, Layers, MousePointer2, Sparkles } from "lucide-react";
import { SmartCampusSso } from "@/components/auth/smart-campus-sso";
import { HERO_PROMPTS, landingLevels, type LandingLevel } from "./landing-data";
import { MagneticLink, SlidingTabs } from "./interactive-primitives";
import styles from "./landing.module.css";

const explodedLayers = [
  {
    code: "LAYER 01",
    title: "우리 학교 교과서 단원 맥락",
    detail: "핵심 노트 · 평가 포인트 · 범위 밖 개념 차단",
    color: "#818cf8",
    zBase: 0,
  },
  {
    code: "LAYER 02",
    title: "4단계 수준별 풀이 엔진",
    detail: "빠른 요약 · 개념부터 · 문제 적용 · 원리 탐구",
    color: "#a78bfa",
    zBase: 46,
  },
  {
    code: "LAYER 03",
    title: "자동 시각화 캔버스",
    detail: "함수 그래프 · 시대 지도 · 오선 악보 · AI 개념 그림",
    color: "#38bdf8",
    zBase: 92,
  },
  {
    code: "LAYER 04",
    title: "확인 문제 & 복습 노트",
    detail: "정답 대신 힌트부터 · 북마크 · 오답 해결",
    color: "#34d399",
    zBase: 138,
  },
];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const smooth = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 학생 질문을 타자기처럼 순환해서 보여 주는 라이브 입력 바 */
function TypewriterPromptBar() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(HERO_PROMPTS[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const full = HERO_PROMPTS[promptIndex];
    const delay = !deleting && typedLength === full.length ? 2100 : deleting ? 22 : 46;
    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (typedLength < full.length) {
          setTypedLength((n) => n + 1);
        } else {
          setDeleting(true);
        }
      } else if (typedLength > 0) {
        setTypedLength((n) => n - 1);
      } else {
        setDeleting(false);
        setPromptIndex((i) => (i + 1) % HERO_PROMPTS.length);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [deleting, promptIndex, typedLength]);

  return (
    <div className="mt-6 flex max-w-[33rem] items-center gap-2.5 rounded-[14px] border border-brand/15 bg-surface/90 px-4 py-3 shadow-[0_10px_28px_-14px_rgba(64,46,152,0.2)] backdrop-blur">
      <span className="grid size-7 shrink-0 place-items-center rounded-[9px] bg-brand-soft text-brand">
        <Sparkles size={15} aria-hidden="true" />
      </span>
      <p className="min-w-0 flex-1 truncate text-[.86rem] font-semibold text-ink-2" aria-live="off">
        {HERO_PROMPTS[promptIndex].slice(0, typedLength)}
        <span className={styles.caret} aria-hidden="true" />
      </p>
      <span className="hidden shrink-0 rounded-[8px] bg-surface-2 px-2 py-1 text-[.68rem] font-extrabold text-ink-4 sm:inline">
        LIVE
      </span>
    </div>
  );
}

/**
 * 첫 화면 시네마틱 3D 무대:
 * - 스크롤 전: 마우스 틸트·스포트라이트·4단계 실시간 전환이 작동하는 다크 글로우 워크스페이스
 * - 스크롤 중(데스크톱): 4개의 학습 층이 Z축으로 입체 분해되며 각 층의 역할을 보여 줍니다.
 */
export function HeroStage() {
  const stageRef = useRef<HTMLElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const explodeCopyRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const explodedStackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerRef = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const scrollProgressRef = useRef(0);

  const [level, setLevel] = useState<LandingLevel>("FOUNDATION");
  const [drawn, setDrawn] = useState(false);

  const activeLevel = landingLevels.find((item) => item.level === level) ?? landingLevels[1];

  useEffect(() => {
    const timer = window.setTimeout(() => setDrawn(true), 240);
    return () => window.clearTimeout(timer);
  }, []);

  // 60fps GPU 스크롤·틸트 합성 루프 (스크롤 중 React 리렌더 없음)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    const tick = () => {
      const el = stageRef.current;
      const isDesktop = window.innerWidth >= 1024;

      if (el && isDesktop) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        scrollProgressRef.current = clamp(-rect.top / scrollable, 0, 1);
      } else {
        scrollProgressRef.current = 0;
      }

      const p = scrollProgressRef.current;
      const ptr = pointerRef.current;
      ptr.sx += (ptr.x - ptr.sx) * 0.08;
      ptr.sy += (ptr.y - ptr.sy) * 0.08;

      const copyOut = smooth(0.06, 0.34, p);
      const explodeIn = smooth(0.26, 0.72, p);
      const explodeCopyIn = smooth(0.42, 0.74, p);

      if (heroCopyRef.current && isDesktop) {
        heroCopyRef.current.style.opacity = String((1 - copyOut).toFixed(3));
        heroCopyRef.current.style.transform = `translate3d(0, ${(-copyOut * 52).toFixed(1)}px, 0)`;
        heroCopyRef.current.style.pointerEvents = copyOut > 0.7 ? "none" : "auto";
      } else if (heroCopyRef.current) {
        heroCopyRef.current.style.opacity = "1";
        heroCopyRef.current.style.transform = "none";
        heroCopyRef.current.style.pointerEvents = "auto";
      }

      if (explodeCopyRef.current) {
        explodeCopyRef.current.style.opacity = isDesktop ? String(explodeCopyIn.toFixed(3)) : "0";
        explodeCopyRef.current.style.transform = `translate3d(0, ${((1 - explodeCopyIn) * 32).toFixed(1)}px, 0)`;
        explodeCopyRef.current.style.pointerEvents = isDesktop && explodeCopyIn > 0.5 ? "auto" : "none";
      }

      if (rigRef.current && isDesktop) {
        const tiltY = ptr.sx * 6.5 * (1 - explodeIn * 0.65);
        const tiltX = -ptr.sy * 5.0 * (1 - explodeIn * 0.65);
        const rx = 4 * (1 - explodeIn) + 18 * explodeIn + tiltX;
        const ry = -7 * (1 - explodeIn) + -20 * explodeIn + tiltY;
        const tx = -explodeIn * 24;
        const ty = -explodeIn * 14;
        rigRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      } else if (rigRef.current) {
        rigRef.current.style.transform = "none";
      }

      if (mainCardRef.current && isDesktop) {
        const cardFade = smooth(0.24, 0.52, p);
        mainCardRef.current.style.opacity = String((1 - cardFade * 0.88).toFixed(3));
        mainCardRef.current.style.transform = `translate3d(0, ${(cardFade * 18).toFixed(1)}px, ${(-cardFade * 70).toFixed(1)}px) scale(${(1 - cardFade * 0.05).toFixed(3)})`;
      } else if (mainCardRef.current) {
        mainCardRef.current.style.opacity = "1";
        mainCardRef.current.style.transform = "none";
      }

      if (explodedStackRef.current) {
        explodedStackRef.current.style.opacity = isDesktop ? String(explodeIn.toFixed(3)) : "0";
        explodedStackRef.current.style.pointerEvents = isDesktop && explodeIn > 0.4 ? "auto" : "none";
      }

      layerRefs.current.forEach((layerEl, idx) => {
        if (!layerEl || !isDesktop) return;
        const spec = explodedLayers[idx];
        const lift = explodeIn * (spec.zBase * 1.12);
        const yOffset = (idx - 1.5) * 14 * (1 - explodeIn) + (1.5 - idx) * 102 * explodeIn;
        const xOffset = (idx - 1.5) * 18 * explodeIn;
        layerEl.style.transform = `translate3d(${xOffset.toFixed(1)}px, ${yOffset.toFixed(1)}px, ${lift.toFixed(1)}px)`;
      });

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  function handleStagePointer(event: ReactMouseEvent<HTMLElement>) {
    pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
  }

  function handleStageLeave() {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }

  function handleCardSpotlight(event: ReactMouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
    event.currentTarget.style.setProperty("--spot-alpha", "1");
  }

  return (
    <section
      ref={stageRef}
      id="hero"
      aria-label="LearnCraft 학생용 소개"
      className={styles.heroStage}
      onMouseMove={handleStagePointer}
      onMouseLeave={handleStageLeave}
    >
      <div className={`${styles.heroSticky} relative`}>
        <div className={styles.heroBackdrop} aria-hidden="true" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1220px] items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-12 lg:py-0">
          {/* 왼쪽: 첫 화면 카피 ↔ 스크롤 분해 시 설명으로 교체 */}
          <div className="relative min-w-0">
            <div ref={heroCopyRef}>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/85 px-3.5 py-1.5 text-[.76rem] font-extrabold tracking-[.08em] text-brand shadow-xs backdrop-blur">
                <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
                00 / 우리 학교 교과서를 아는 AI 튜터
              </p>

              <h1 className="font-learning mt-6 text-[2.55rem] font-bold leading-[1.16] tracking-[-0.052em] text-ink sm:text-[3.75rem] lg:text-[4.15rem]">
                같은 질문도,
                <br />
                <span className="relative inline-block text-brand-dark">
                  내 수준에 맞게.
                  <svg
                    className={`${styles.penSvg} ${drawn ? styles.penDrawn : ""} pointer-events-none absolute -bottom-2.5 left-0 h-3.5 w-full overflow-visible`}
                    viewBox="0 0 320 18"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      pathLength={1}
                      d="M4 13 C 96 4, 212 4, 316 11"
                      stroke="#6847e8"
                      strokeWidth="5"
                      opacity="0.42"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 max-w-[31rem] text-[1.02rem] leading-8 text-ink-3 sm:text-[1.08rem]">
                우리 학교 교과서 단원 안에서 묻고, 그래프·지도·개념 그림으로 이해하고,
                확인 문제와 복습 노트로 내 것으로 만들어요.
              </p>

              <TypewriterPromptBar />

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticLink href="/login" variant="primary">
                  학습 시작하기
                </MagneticLink>
                <a
                  href="#compare"
                  className="inline-flex min-h-[3.6rem] items-center gap-2 rounded-[15px] border border-line bg-surface/85 px-5 text-[.94rem] font-bold text-ink-2 backdrop-blur transition-colors hover:border-brand/30 hover:bg-surface hover:text-ink"
                >
                  GPT·Gemini와 비교해 보기
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="max-w-[31rem]">
                <SmartCampusSso />
              </div>

              <ol className="mt-8 grid max-w-[34rem] grid-cols-3 gap-4 border-t border-line pt-5">
                {[
                  ["01", "교과서 기준", "채택 단원·범위 맞춤"],
                  ["02", "4단계 수준", "요약부터 원리까지"],
                  ["03", "시각화·복습", "그래프·지도·오답 노트"],
                ].map(([num, title, desc]) => (
                  <li key={num}>
                    <span className="figure text-[.74rem] font-bold text-brand">{num}</span>
                    <strong className="mt-0.5 block text-[.86rem] font-bold text-ink">{title}</strong>
                    <span className="mt-0.5 block text-[.74rem] leading-5 text-ink-4">{desc}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 스크롤해 3D 분해가 열릴 때 나타나는 설명 (데스크톱) */}
            <div
              ref={explodeCopyRef}
              className="pointer-events-none hidden lg:absolute lg:inset-x-0 lg:top-1/2 lg:block lg:-translate-y-1/2"
              style={{ opacity: 0 }}
            >
              <p className="inline-flex items-center gap-2 text-[.78rem] font-extrabold tracking-[.1em] text-brand">
                <Layers size={15} aria-hidden="true" />
                01 / ONE QUESTION, FOUR LAYERS
              </p>
              <h2 className="font-learning mt-5 text-[2.6rem] font-bold leading-[1.24] tracking-[-0.045em] text-ink">
                하나의 질문에,
                <br />
                네 개의 학습 층이
                <br />
                함께 움직여요.
              </h2>
              <p className="mt-5 max-w-[27rem] text-[1rem] leading-8 text-ink-3">
                단순히 글만 길게 답하는 챗봇이 아니에요. 질문 하나를 보내면{" "}
                <strong className="text-ink">교과서 단원 맥락 · 수준별 설명 · 자동 시각화 · 확인 문제</strong>가
                하나의 학습 흐름으로 맞물려 작동합니다.
              </p>
              <a
                href="#compare"
                className="mt-7 inline-flex items-center gap-1.5 text-[.9rem] font-bold text-brand transition hover:translate-x-0.5"
              >
                범용 AI와 직접 비교해 보기 →
              </a>
            </div>
          </div>

          {/* 오른쪽: 인터랙티브 다크 글로우 워크스페이스 ↔ 4층 3D 분해 무대 */}
          <div className={`${styles.stage3dRoot} relative min-w-0`}>
            <div ref={rigRef} className={styles.stage3dRig}>
              {/* 메인 히어로 라이브 카드 */}
              <div ref={mainCardRef} className={styles.glowShell}>
                <div
                  className={`${styles.glowShellInner} ${styles.spotlightCardDark} rounded-[24.5px] border-0`}
                  onMouseMove={handleCardSpotlight}
                  onMouseLeave={(e) => e.currentTarget.style.setProperty("--spot-alpha", "0")}
                >
                  {/* 배경 궤도 링 장식 (UI Lens 스튜디오 무드) */}
                  <svg
                    className="pointer-events-none absolute -right-14 -top-12 h-72 w-72 opacity-20"
                    viewBox="0 0 260 260"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="130" cy="130" r="118" stroke="url(#heroRing)" strokeWidth="1" />
                    <circle cx="130" cy="130" r="84" stroke="url(#heroRing)" strokeWidth="1" />
                    <circle cx="130" cy="130" r="50" stroke="url(#heroRing)" strokeWidth="1" />
                    <defs>
                      <linearGradient id="heroRing" x1="0" y1="0" x2="260" y2="260">
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* 상단 스튜디오 바 */}
                  <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5 text-[.74rem] font-bold text-white/70">
                    <span className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                      <span className="tracking-[.08em] text-white/90">LIVE WORKSPACE</span>
                      <span className="hidden text-white/30 sm:inline">|</span>
                      <span className="hidden items-center gap-1 text-violet-200/90 sm:inline-flex">
                        <BookOpenText size={13} aria-hidden="true" />
                        공통수학1 · 이차방정식과 이차함수
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-white/55">
                      직접 눌러보세요 <MousePointer2 size={12} aria-hidden="true" />
                    </span>
                  </div>

                  {/* 본문 인터랙션 영역 */}
                  <div className="relative z-10 grid gap-4 p-5 sm:p-6">
                    {/* 학생 질문 버블 */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[.7rem] font-bold text-emerald-300">
                        교과서 단원 맞춤 · 미분 제외
                      </span>
                      <p className="rounded-[15px] rounded-br-[5px] bg-brand px-4 py-2 text-[.84rem] font-bold text-white shadow-[0_10px_24px_rgba(104,71,232,0.45)]">
                        y = x² − 4x + 3 꼭짓점 알려줘
                      </p>
                    </div>

                    {/* 애니메이티드 4단계 수준 전환 탭 */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <SlidingTabs
                        tone="dark"
                        ariaLabel="히어로 답변 방식 체험"
                        activeId={level}
                        onSelect={setLevel}
                        items={landingLevels.map((item) => ({ id: item.level, label: item.label }))}
                      />
                    </div>

                    {/* 수준별 답변 + 실시간 포물선 SVG */}
                    <div className="grid gap-3 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                      <div className="flex flex-col justify-between rounded-[16px] border border-white/10 bg-white/[0.045] p-4">
                        <div>
                          <p className="text-[.72rem] font-extrabold tracking-[.06em] text-violet-300">
                            {activeLevel.label} · {activeLevel.description}
                          </p>
                          <p key={activeLevel.level} className="app-enter mt-2.5 text-[.92rem] leading-7 text-white/90">
                            {activeLevel.heroSummary}
                          </p>
                        </div>
                        <div className="mt-4 rounded-[11px] border border-violet-400/25 bg-violet-500/15 px-3 py-2 font-mono text-[.78rem] font-semibold text-violet-100">
                          {activeLevel.heroFormula}
                        </div>
                      </div>

                      {/* 실시간 드로잉 포물선 미니 그래프 */}
                      <div className="relative flex flex-col justify-between rounded-[16px] border border-white/10 bg-[#0d1021] p-3.5">
                        <div className="flex items-center justify-between text-[.68rem] font-bold text-white/50">
                          <span>자동 첨부 그래프</span>
                          <span className="text-sky-300">y = x² − 4x + 3</span>
                        </div>
                        <svg viewBox="0 0 180 120" className="my-1.5 h-28 w-full" aria-label="꼭짓점 (2, -1)이 표시된 이차함수 포물선">
                          {/* 격자 */}
                          <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
                            <line x1="20" y1="20" x2="164" y2="20" />
                            <line x1="20" y1="50" x2="164" y2="50" />
                            <line x1="20" y1="80" x2="164" y2="80" />
                            <line x1="56" y1="10" x2="56" y2="110" />
                            <line x1="92" y1="10" x2="92" y2="110" />
                            <line x1="128" y1="10" x2="128" y2="110" />
                          </g>
                          {/* x축 / y축 */}
                          <line x1="16" y1="74" x2="168" y2="74" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
                          <line x1="42" y1="10" x2="42" y2="110" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
                          {/* 대칭축 점선 */}
                          <line x1="98" y1="18" x2="98" y2="104" stroke="#a78bfa" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                          {/* 포물선 곡선 */}
                          <path
                            key={level}
                            pathLength={1}
                            d="M 46 16 Q 98 176 150 16"
                            fill="none"
                            stroke="url(#parabolaStroke)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            className={styles.curveDraw}
                          />
                          {/* 꼭짓점 펄스 */}
                          <circle cx="98" cy="96" r="6" fill="#38bdf8" className={styles.vertexPulse} />
                          <circle cx="98" cy="96" r="4" fill="#ffffff" stroke="#6847e8" strokeWidth="2.5" />
                          <text x="108" y="102" fill="#e0e7ff" fontSize="10" fontWeight="700">
                            (2, −1)
                          </text>
                          <defs>
                            <linearGradient id="parabolaStroke" x1="46" y1="16" x2="150" y2="16">
                              <stop offset="0%" stopColor="#a78bfa" />
                              <stop offset="50%" stopColor="#38bdf8" />
                              <stop offset="100%" stopColor="#34d399" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="flex items-center justify-between text-[.68rem] text-white/60">
                          <span>대칭축 x = 2</span>
                          <span className="font-bold text-emerald-300">최솟값 −1</span>
                        </div>
                      </div>
                    </div>

                    {/* 하단 후속 액션 바 */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-[.73rem]">
                      <div className="flex flex-wrap gap-1.5">
                        {["더 쉽게", "더 깊게", "확인 문제", "북마크 저장", "PDF"].map((chip) => (
                          <span
                            key={chip}
                            className="rounded-[9px] border border-white/12 bg-white/[0.06] px-2.5 py-1 font-semibold text-white/80"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 font-semibold text-violet-200/80">
                        <CheckCircle2 size={13} aria-hidden="true" /> 스크롤하면 4개 층이 분해돼요
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 스크롤 시 공중에 떠오르는 4개 3D 분해 레이어 (데스크톱) */}
              <div
                ref={explodedStackRef}
                aria-hidden="true"
                className="pointer-events-none hidden lg:absolute lg:inset-0 lg:flex lg:flex-col lg:items-center lg:justify-center"
                style={{ opacity: 0, transformStyle: "preserve-3d" }}
              >
                {explodedLayers.map((layer, idx) => (
                  <div
                    key={layer.code}
                    ref={(node) => {
                      layerRefs.current[idx] = node;
                    }}
                    className={`${styles.explodedLayer} absolute w-[90%] rounded-[18px] border border-white/20 bg-[#171b33]/94 px-5 py-3.5 text-white shadow-[0_24px_48px_-14px_rgba(10,12,28,0.62)] backdrop-blur-md`}
                    style={{
                      borderLeftWidth: "4px",
                      borderLeftColor: layer.color,
                    }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="figure text-[.7rem] font-extrabold tracking-[.12em]" style={{ color: layer.color }}>
                        {layer.code}
                      </span>
                      <span className="h-1.5 w-12 rounded-full opacity-75" style={{ background: layer.color }} />
                    </div>
                    <p className="font-learning mt-1.5 text-[1.1rem] font-bold text-white">{layer.title}</p>
                    <p className="mt-0.5 text-[.82rem] text-white/70">{layer.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
