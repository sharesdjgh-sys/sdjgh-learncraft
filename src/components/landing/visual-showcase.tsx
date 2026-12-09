"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { featuredVisuals, moreVisuals, type LandingVisualItem } from "./landing-data";
import { Reveal } from "./scroll-kit";
import styles from "./landing.module.css";

const items = [...featuredVisuals, ...moreVisuals];
const subjects = ["전체", "수학", "한국사", "통합과학", "통합사회"];

export function VisualShowcase() {
  const [subject, setSubject] = useState("전체");
  const [selected, setSelected] = useState<LandingVisualItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const visible = subject === "전체" ? items : items.filter(item => item.subject === subject);

  function openImage(item: LandingVisualItem, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelected(item);
    dialogRef.current?.showModal();
  }

  return (
    <section id="visuals" aria-labelledby="visual-title" className={styles.showcase}>
      <div className={styles.showcaseAurora} aria-hidden="true" />
      <div className={cn(styles.shell, styles.showcaseInner)}>
        <Reveal className={styles.sectionIntro}>
          <div>
            <p className={styles.eyebrow}>눈으로 이해하는 공부</p>
            <h2 id="visual-title" className={styles.sectionTitle}>“그림으로 보여 줘.”<br /><span className={styles.showcaseAccent}>이 한마디면 돼요.</span></h2>
          </div>
          <p className={styles.sectionDescription}>그래프부터 시대 지도까지.<br />실제 답변에 나온 시각 자료를 살펴보세요.</p>
        </Reveal>
        <div className={styles.galleryToolbar}>
          <div className={styles.subjectFilters} role="group" aria-label="시각 자료 과목 선택">
            {subjects.map(value => (
              <button type="button" key={value} aria-pressed={subject === value}
                className={cn(styles.subjectFilter, subject === value && styles.subjectFilterActive)}
                onClick={() => setSubject(value)}>{value}</button>
            ))}
          </div>
          <p className={styles.galleryHint}><ZoomIn size={15} aria-hidden="true" /> 그림을 누르면 크게 볼 수 있어요</p>
        </div>
        <p className="sr-only" aria-live="polite">{subject} 시각 자료 {visible.length}개</p>
        <div className={cn(styles.showcaseGrid, subject !== "전체" && styles.showcaseFiltered)}>
          {visible.map((item, index) => (
            <button type="button" key={item.id} className={cn(styles.showcaseCard, subject === "전체" && index < 2 && styles.showcaseFeatured)}
              onClick={event => openImage(item, event.currentTarget)} aria-label={item.label + " 크게 보기"}>
              <span className={styles.showcaseImage}>
                <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height}
                  sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 40vw" />
                <span className={styles.zoomBadge} aria-hidden="true"><ZoomIn size={18} /></span>
              </span>
              <span className={styles.showcaseCaption}>
                <span className={styles.subjectLabel}>{item.subject}</span>
                <span className={styles.visualTitle}>{item.label}<ArrowUpRight size={19} aria-hidden="true" /></span>
                <span className={styles.visualDescription}>{item.caption}</span>
              </span>
            </button>
          ))}
        </div>
        <p className={styles.galleryFootnote}>실제 생성 예시예요. 질문과 단원에 따라 답변과 그림은 달라질 수 있어요.</p>
      </div>
      <dialog ref={dialogRef} className={styles.visualDialog} aria-labelledby="visual-dialog-title"
        onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
        onClose={() => { setSelected(null); triggerRef.current?.focus({ preventScroll: true }); }}>
        {selected && (
          <div className={styles.dialogContent}>
            <div className={styles.dialogHeader}>
              <div><p className={styles.subjectLabel}>{selected.subject}</p><h3 id="visual-dialog-title">{selected.label}</h3></div>
              <button type="button" autoFocus aria-label="확대 이미지 닫기" onClick={() => dialogRef.current?.close()}><X size={22} /></button>
            </div>
            <div className={styles.dialogImage}>
              <Image src={selected.image.src} alt={selected.image.alt} width={selected.image.width} height={selected.image.height} sizes="90vw" />
            </div>
            <p className={styles.dialogCaption}>{selected.caption}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}
