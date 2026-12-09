import { ArrowDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./scroll-kit";
import styles from "./landing.module.css";

const rows = [
  { label: "교과서 범위", general: "배울 자료와 단원 맥락을 대화에 알려줘요.", ours: "학교에 등록된 교과서 목차에서 단원을 골라요." },
  { label: "설명 수준", general: "원하는 수준과 학습 목표를 대화로 요청해요.", ours: "4가지 답변 방식과 ‘더 쉽게·더 깊게’를 바로 선택해요." },
  { label: "그림으로 이해", general: "필요한 시각 자료를 요청하며 함께 살펴봐요.", ours: "과목별 그래프·지도·도형·흐름도를 답변 안에서 봐요." },
  { label: "이해 확인", general: "학습 모드나 대화로 문제와 힌트를 받아요.", ours: "답변 아래 확인 문제에서 힌트·채점·풀이로 이어져요." },
  { label: "시험 전 복습", general: "대화와 자료를 중심으로 공부를 이어가요.", ours: "과목·단원별 북마크, 오답 기록, PDF로 다시 꺼내봐요." },
];

export function Comparison() {
  return (
    <section id="comparison" className={styles.comparisonSection} aria-labelledby="comparison-title">
      <div className={cn(styles.shell, styles.comparisonLayout)}>
        <Reveal className={styles.comparisonIntro}>
          <p className={styles.eyebrow}>우리 학교에서 공부한다면</p>
          <h2 id="comparison-title" className={styles.sectionTitle}>ChatGPT·Gemini와<br /><span className={styles.accentText}>무엇이 다를까요?</span></h2>
          <p className={styles.comparisonDescription}>LearnCraft는 우리 학교 교과서에서 출발해,<br className="hidden sm:block" /> 이해하고 확인하고 복습하는 과정을 한곳에 모았어요.</p>
          <div className={styles.comparisonFlow} aria-label="교과서에서 설명, 확인, 복습으로 이어지는 학습 흐름">
            <span>우리 학교 교과서</span><ArrowDown size={16} aria-hidden="true" />
            <strong>내 수준에 맞는 설명</strong><ArrowDown size={16} aria-hidden="true" />
            <span>확인 문제 · 북마크 · 복습</span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className={styles.comparisonTable}>
            <div className={styles.comparisonHead} aria-hidden="true">
              <span>공부할 때</span><span>ChatGPT · Gemini<small>범용 AI로 공부하기</small></span><span>LearnCraft<small>우리 학교에 맞춘 학습 공간</small></span>
            </div>
            <dl>
              {rows.map(row => (
                <div className={styles.comparisonRow} key={row.label}>
                  <dt>{row.label}</dt>
                  <dd className={styles.comparisonGeneral}><span className={styles.comparisonMobileLabel}>ChatGPT · Gemini</span>{row.general}</dd>
                  <dd className={styles.comparisonOurs}><span className={styles.comparisonMobileLabel}>LearnCraft</span><span><Check size={15} aria-hidden="true" />{row.ours}</span></dd>
                </div>
              ))}
            </dl>
          </div>
          <p className={styles.comparisonNote}>ChatGPT와 Gemini도 학습 안내와 퀴즈 등을 지원해요. 위 내용은 기능의 유무보다, 우리 학교에서 공부를 시작하고 이어가는 방식을 비교한 것이에요.</p>
          <p className={styles.comparisonSources}>
            공식 학습 기능 안내:
            <a href="https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt" target="_blank" rel="noopener noreferrer">ChatGPT<span className="sr-only"> (새 창)</span></a>
            <span aria-hidden="true">·</span>
            <a href="https://support.google.com/gemini/answer/16448384?hl=ko" target="_blank" rel="noopener noreferrer">Gemini<span className="sr-only"> (새 창)</span></a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
