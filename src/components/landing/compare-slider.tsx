"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { compareScenarios, type CompareScenario } from "./landing-data";
import { PenCallout, SlidingTabs, SpotlightCard } from "./interactive-primitives";

function ScenarioMiniVisual({ kind }: { kind: CompareScenario["visualHint"] }) {
  if (kind === "parabola") {
    return (
      <div className="mt-4 rounded-[14px] border border-brand/20 bg-brand-page/75 p-3.5">
        <div className="flex items-center justify-between text-[.72rem] font-bold text-brand-dark">
          <span>자동 첨부 그래프</span>
          <span>꼭짓점 (2, 5) · 최댓값 5</span>
        </div>
        <svg viewBox="0 0 280 96" className="mt-2 h-22 w-full" aria-hidden="true">
          <g stroke="rgba(74,49,187,0.08)" strokeWidth="1">
            <line x1="20" y1="24" x2="260" y2="24" />
            <line x1="20" y1="50" x2="260" y2="50" />
            <line x1="80" y1="8" x2="80" y2="86" />
            <line x1="140" y1="8" x2="140" y2="86" />
            <line x1="200" y1="8" x2="200" y2="86" />
          </g>
          <line x1="16" y1="78" x2="264" y2="78" stroke="rgba(48,52,91,0.28)" strokeWidth="1.2" />
          <line x1="68" y1="8" x2="68" y2="88" stroke="rgba(48,52,91,0.28)" strokeWidth="1.2" />
          <path d="M 58 84 Q 140 -34 222 84" fill="none" stroke="#6847e8" strokeWidth="3" strokeLinecap="round" />
          <line x1="140" y1="24" x2="140" y2="78" stroke="#6847e8" strokeDasharray="3 3" strokeWidth="1.3" />
          <circle cx="140" cy="25" r="5" fill="#6847e8" />
          <text x="152" y="29" fill="#4a31bb" fontSize="11" fontWeight="800">
            최댓값 (2, 5)
          </text>
        </svg>
      </div>
    );
  }
  if (kind === "map") {
    return (
      <div className="mt-4 rounded-[14px] border border-brand/20 bg-[#f4f7ff] p-3.5">
        <div className="flex items-center justify-between text-[.72rem] font-bold text-brand-dark">
          <span>자동 첨부 · 5세기 후반 시대 지도</span>
          <span>한강 유역 강조</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[.76rem] font-bold">
          <span className="rounded-[10px] bg-[#fde2e1] px-2.5 py-2.5 text-[#9b2c2c]">고구려 (만주~한강)</span>
          <span className="rounded-[10px] bg-[#fef3c7] px-2.5 py-2.5 text-[#92400e]">백제 (웅진)</span>
          <span className="rounded-[10px] bg-[#dbeafe] px-2.5 py-2.5 text-[#1e40af]">신라 · 가야</span>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-4 grid grid-cols-3 gap-2 text-[.75rem]">
      <div className="rounded-[12px] border border-brand/20 bg-brand-page px-3 py-2.5">
        <span className="block font-extrabold text-brand-dark">북마크</span>
        <span className="mt-0.5 block text-ink-3">단원별 정리</span>
      </div>
      <div className="rounded-[12px] border border-ok/25 bg-[var(--ok-page)] px-3 py-2.5">
        <span className="block font-extrabold text-ok">오답 기록</span>
        <span className="mt-0.5 block text-ink-3">복습 → 해결함</span>
      </div>
      <div className="rounded-[12px] border border-line bg-surface-2 px-3 py-2.5">
        <span className="block font-extrabold text-ink">PDF 저장</span>
        <span className="mt-0.5 block text-ink-3">그림까지 출력</span>
      </div>
    </div>
  );
}

/**
 * 같은 학생 질문에 대해 범용 AI(ChatGPT·Gemini)와 LearnCraft가 어떻게 다르게 답하는지
 * 나란히 대조해 보여 주는 인터랙티브 비교 무대입니다.
 */
export function CompareSlider() {
  const [scenarioId, setScenarioId] = useState(compareScenarios[0].id);
  const [focusSide, setFocusSide] = useState<"generic" | "learncraft">("learncraft");

  const scenario = compareScenarios.find((item) => item.id === scenarioId) ?? compareScenarios[0];

  return (
    <section id="compare" className="scroll-mt-20 border-y border-line bg-surface/75 py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[40rem]">
            <p className="text-[.78rem] font-extrabold tracking-[.1em] text-brand">
              02 / BEFORE &amp; AFTER COMPARISON
            </p>
            <h2 className="font-learning mt-3 text-[2rem] font-bold leading-[1.28] tracking-[-0.048em] text-ink sm:text-[2.85rem]">
              같은 질문을 던졌을 때,
              <br />
              <span className="text-brand-dark">무엇이 달라질까요?</span>
            </h2>
          </div>

          <SlidingTabs
            ariaLabel="비교할 학습 상황 선택"
            activeId={scenario.id}
            onSelect={setScenarioId}
            items={compareScenarios.map((item) => ({ id: item.id, label: item.tag }))}
          />
        </div>

        {/* 학생 질문 바 */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-line bg-surface px-5 py-4 shadow-[var(--lift-1)]">
          <p className="text-[.94rem] font-bold text-ink sm:text-[1rem]">
            <span className="mr-2.5 inline-flex rounded-[8px] bg-ink px-2.5 py-1 text-[.72rem] font-extrabold text-white">
              학생 질문
            </span>
            “{scenario.question}”
          </p>

          {/* 모바일 전용: 두 답변을 한 화면씩 깔끔하게 전환 */}
          <div className="lg:hidden">
            <SlidingTabs
              ariaLabel="비교 대상 선택"
              activeId={focusSide}
              onSelect={setFocusSide}
              items={[
                { id: "generic", label: "범용 AI 답변" },
                { id: "learncraft", label: "LearnCraft 답변" },
              ]}
            />
          </div>
        </div>

        {/* 듀얼 디프 비교 무대 (데스크톱 나란히 + 호버 포커스 / 모바일 탭 전환) */}
        <div key={scenario.id} className="app-enter relative mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-stretch">
          {/* 왼쪽: 범용 AI (ChatGPT · Gemini) */}
          <div
            onMouseEnter={() => setFocusSide("generic")}
            onMouseLeave={() => setFocusSide("learncraft")}
            className={`${focusSide === "generic" ? "block" : "hidden lg:block"} flex flex-col rounded-[22px] border border-line bg-[#eef0f6]/90 p-6 transition-all duration-300 sm:p-7 ${
              focusSide === "learncraft" ? "lg:opacity-80" : "lg:opacity-100 lg:shadow-[var(--lift-2)]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3f4459] px-3 py-1 text-[.74rem] font-extrabold text-white">
                {scenario.genericLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-danger/25 bg-[var(--danger-page)] px-3 py-1 text-[.73rem] font-bold text-danger">
                <AlertTriangle size={13} aria-hidden="true" />
                {scenario.genericWarn}
              </span>
            </div>

            <div className="mt-5 flex-1 space-y-2.5 text-[.9rem] leading-7 text-[#555b70]">
              {scenario.genericLines.map((line) => (
                <p key={line} className="rounded-[13px] border border-black/[0.06] bg-white/75 px-4 py-3">
                  {line}
                </p>
              ))}
            </div>

            <div className="mt-5 rounded-[14px] border border-danger/20 bg-white/80 p-4 text-[.84rem] leading-6 text-[#494f66]">
              <p className="flex items-center gap-1.5 font-extrabold text-danger">
                <AlertTriangle size={15} aria-hidden="true" /> 공부할 때 아쉬운 점
              </p>
              <p className="mt-1.5 font-semibold text-ink-2">{scenario.genericFoot}</p>
            </div>
          </div>

          {/* 데스크톱 중앙 전환 배지 */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[46%] top-1/2 z-20 hidden size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-brand text-white shadow-[0_10px_24px_rgba(104,71,232,0.42)] lg:grid"
          >
            <ArrowRight size={18} />
          </span>

          {/* 오른쪽: LearnCraft (스포트라이트 호버 카드) */}
          <div
            onMouseEnter={() => setFocusSide("learncraft")}
            className={focusSide === "learncraft" ? "block" : "hidden lg:block"}
          >
            <SpotlightCard className="flex h-full flex-col border-brand/25 bg-surface p-6 shadow-[0_24px_60px_-28px_rgba(74,49,187,0.28)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[.74rem] font-extrabold text-white shadow-[0_6px_16px_rgba(104,71,232,0.35)]">
                    <Sparkles size={13} aria-hidden="true" /> LearnCraft
                  </span>
                  <span className="rounded-full border border-brand/20 bg-brand-page px-3 py-1 text-[.73rem] font-bold text-brand-dark">
                    {scenario.lcUnit}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ok-page)] px-3 py-1 text-[.73rem] font-bold text-ok">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {scenario.lcBadge}
                </span>
              </div>

              <div className="mt-4">
                <PenCallout key={scenario.id} text={scenario.lcCallout} active />
              </div>

              <p className="font-learning mt-4 text-[1.06rem] font-bold leading-7 text-ink">{scenario.lcLead}</p>

              <ul className="mt-3 grid gap-2 text-[.88rem] leading-7 text-ink-2">
                {scenario.lcSteps.map((step) => (
                  <li key={step} className="rounded-[12px] border border-line bg-surface-2/75 px-3.5 py-2.5 font-medium">
                    {step}
                  </li>
                ))}
              </ul>

              <ScenarioMiniVisual kind={scenario.visualHint} />

              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {scenario.lcActions.map((action) => (
                  <span
                    key={action}
                    className="rounded-[9px] border border-brand/20 bg-brand-page px-3 py-1 text-[.74rem] font-bold text-brand-dark"
                  >
                    {action}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* 하단 4개 핵심 차별점 빠른 이동 레일 */}
        <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["#textbook", "01", "교과서 단원 기준", "채택 교과서 범위와 다루지 않는 내용까지 구분해요"],
            ["#level", "02", "4단계 수준 맞춤", "매번 프롬프트 쓰지 않고 버튼으로 깊이를 조절해요"],
            ["#visual", "03", "자동 그림·시각화", "그래프·지도·악보·개념 그림이 필요한 자리에 붙어요"],
            ["#review", "04", "단원별 복습 노트", "북마크·오답 기록·PDF·학습 성찰이 한곳에 쌓여요"],
          ].map(([href, num, title, desc]) => (
            <a key={num} href={href} className="group block">
              <span className="figure text-[.8rem] font-bold text-brand">{num}</span>
              <strong className="font-learning mt-1 block text-[1.08rem] font-bold text-ink transition-colors group-hover:text-brand-dark">
                {title}
              </strong>
              <p className="mt-1.5 text-[.84rem] leading-6 text-ink-3">{desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
