"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./landing.module.css";

const steps = [
  ["학년·과목 고르기", "내가 공부할 과목부터"],
  ["단원 고르기", "교과서 목차에서 선택"],
  ["궁금한 내용 묻기", "어려우면 더 쉽게"],
  ["확인 문제 풀기", "힌트로 이해를 점검"],
  ["북마크로 복습", "저장한 설명 다시 보기"],
];

/** Trigger on the list itself so mobile readers see the complete sequence. */
export function LearningPath() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    element.dataset.motion = "pending";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .35) return;
      element.dataset.motion = "shown";
      observer.disconnect();
    }, { threshold: .35, rootMargin: "0px 0px -64px 0px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.motion;
    };
  }, []);

  return <ol ref={list} className={styles.learningPath} aria-label="LearnCraft 공부 순서">
    {steps.map(([title, description], index) => (
      <li key={title} style={{ "--step-delay": `${index * 220}ms` } as CSSProperties}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <strong><span className={styles.markerText}>{title}</span></strong>
        <small>{description}</small>
      </li>
    ))}
  </ol>;
}
