"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { LANDING_QUESTION_LIMIT, saveLandingQuestion } from "@/lib/landing-question";
import styles from "./closing-invitation.module.css";

const examples = [
  { subject: "국어", question: "이 문장에서 왜 반어법을 쓴 거야?" },
  { subject: "과학", question: "땀이 마르면 왜 시원해져?" },
  { subject: "영어", question: "have been과 have gone은 뭐가 달라?" },
];

export function FirstQuestion() {
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [leaving, startTransition] = useTransition();
  const router = useRouter();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (leaving) return;
    try { saveLandingQuestion(question); }
    catch {
      if (question.trim()) {
        setError("이 브라우저에서는 질문을 잠시 보관할 수 없어요. 적은 내용을 복사한 뒤 로그인해 주세요.");
        return;
      }
    }
    startTransition(() => router.push("/login"));
  }

  return (
    <form onSubmit={start} className={styles.composer} aria-labelledby="first-question-label">
      <div className={styles.composerTop}><label id="first-question-label" htmlFor="landing-question">나의 첫 질문</label><span>LearnCraft</span></div>
      <textarea ref={inputRef} id="landing-question" name="question" value={question}
        onChange={(event) => { setQuestion(event.target.value); setError(""); }}
        maxLength={LANDING_QUESTION_LIMIT} rows={4}
        placeholder={"오늘 수업에서, 혼자 공부하다가…\n어디에서 막혔나요?"}
        aria-describedby={error ? "first-question-error" : "first-question-help"}
        onKeyDown={(event) => { if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && !event.nativeEvent.isComposing) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} />
      <div className={styles.suggestions} aria-label="질문 예시">
        <span>이렇게 물어봐도 좋아요</span>
        <div>{examples.map((example) => <button type="button" key={example.subject} aria-label={`${example.subject} 질문 예시: ${example.question}`} onClick={() => { setQuestion(example.question); setError(""); inputRef.current?.focus({ preventScroll: true }); }}><span>{example.subject}</span><span className={styles.sampleQuestion}>{example.question}</span></button>)}</div>
      </div>
      <div className={styles.composerBottom}>
        <p id="first-question-help">질문을 적어도, 바로 시작해도 괜찮아요.</p>
        <button type="submit" className={styles.cta} disabled={leaving}>{leaving ? "학습 공간으로 이동 중" : question.trim() ? "이 질문으로 시작하기" : "LearnCraft 시작하기"}{leaving ? <LoaderCircle size={20} className="animate-spin" aria-hidden="true" /> : <ArrowUpRight size={20} aria-hidden="true" />}</button>
      </div>
      {error && <p id="first-question-error" className={styles.error} role="alert">{error} <Link href="/login">로그인하기</Link></p>}
    </form>
  );
}
