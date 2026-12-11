"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, X, ZoomIn } from "lucide-react";
import captures from "@/data/landing-visual-captures.json";
import { cn } from "@/lib/utils";
import shared from "./landing.module.css";
import styles from "./visual-gallery.module.css";
import { DeviceFrame } from "./app-screen";

type CapturedVisual = {
  id: string; subject: string; label: string; caption: string; question: string;
  course: string; unit: string; capturedAt: string; format?: string;
  references?: { title: string; url: string }[];
  attribution?: { artist: string; title: string; sourceUrl: string; license: string; licenseUrl: string };
  image: { src: string; alt: string; width: number; height: number; original?: { src: string; width: number; height: number } };
};
const items = captures as CapturedVisual[];
const slideDuration = 4000;

export function VisualShowcase() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selected, setSelected] = useState<CapturedVisual | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageButtonRef = useRef<HTMLButtonElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [loadedItem, setLoadedItem] = useState("");
  const [interaction, setInteraction] = useState(0);
  const item = items[page];
  const [titleLead, ...titleRest] = item.label.split(", ");
  const autoPlaying = inView && tabVisible && !reducedMotion && !paused && !reading && !selected && loadedItem === item.id;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= .5), { threshold: [0, .5] });
    observer.observe(section);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motion.matches);
    const updateVisibility = () => setTabVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setPage(current => (current + 1) % items.length);
    }, slideDuration);
    return () => window.clearTimeout(timer);
  }, [autoPlaying, page, interaction]);

  useEffect(() => {
    const filters = filtersRef.current;
    const active = filters?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!filters || !active) return;
    const bounds = filters.getBoundingClientRect();
    const button = active.getBoundingClientRect();
    if (button.left < bounds.left || button.right > bounds.right) {
      filters.scrollTo({ left: filters.scrollLeft + button.left - bounds.left - (bounds.width - button.width) / 2, behavior: reducedMotion ? "instant" : "smooth" });
    }
  }, [page, reducedMotion]);

  useEffect(() => {
    if (!item) return;
    // Warm adjacent captures so paging does not wait for image processing.
    for (const offset of [-1, 1]) {
      const neighbor = items[(page + offset + items.length) % items.length];
      if (neighbor && neighbor.id !== item.id) {
        const image = new window.Image();
        image.src = neighbor.image.src;
      }
    }
  }, [item, page]);

  useEffect(() => {
    if (!selected) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = previous; };
  }, [selected]);

  function changeSubject(index: number) {
    setInteraction(current => current + 1);
    setDirection(index >= page ? 1 : -1);
    setPage(index);
  }
  function changePage(value: number) {
    setInteraction(current => current + 1);
    setDirection(value);
    setPage(current => (current + value + items.length) % items.length);
  }
  function openImage() {
    setSelected(item);
    dialogRef.current?.showModal();
  }

  return <section ref={sectionRef} id="visuals" aria-labelledby="visual-title" className={styles.showcase}>
    <div className={cn(shared.shell, styles.inner)}>
      <header className={styles.heading}>
        <h2 id="visual-title">눈으로 이해하는 공부</h2>
      </header>
      <div ref={filtersRef} className={styles.filters} role="group" aria-label="시각 자료 과목 선택">
        {items.map((value, index) => <button key={value.id} type="button" aria-pressed={index === page} onClick={() => changeSubject(index)}>{value.subject}</button>)}
      </div>
      <div className={styles.viewport} aria-roledescription="캐러셀" aria-label="과목별 실제 시각 자료" onFocusCapture={() => setReading(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setReading(false); }}>
        {item && <div key={item.id} className={styles.page} data-direction={direction < 0 ? "back" : "forward"}>
          <div className={styles.copy}>
            <div className={styles.copyHeading}>
              <p className={styles.subject}><span className={styles.number}>{String(page + 1).padStart(2, "0")}</span>{item.subject}<span>{item.format ?? "실제 답변 캡처"}</span></p>
              <h3>{titleLead}{titleRest.length > 0 && <>,<br /><span>{titleRest.join(", ")}</span></>}</h3>
            </div>
            <div className={styles.copyBody}>
              <blockquote>{item.question}</blockquote>
              <p className={styles.caption} data-learning-takeaway>{item.caption}</p>
            </div>
            <div className={styles.copyMeta}>
              <p className={styles.course}>{item.course}<span>{item.unit}</span></p>
              {item.attribution && <p className={styles.credit}><a href={item.attribution.sourceUrl} target="_blank" rel="noreferrer">{item.attribution.artist} · 작품·사진 출처</a><br /><a href={item.attribution.licenseUrl || item.attribution.sourceUrl} target="_blank" rel="noreferrer">{item.attribution.license}</a></p>}
            </div>
          </div>
          <div className={styles.imageStage} style={{ "--image-ratio": item.image.width / item.image.height } as CSSProperties}>
          <DeviceFrame label={`LearnCraft · ${item.subject} · ${item.format ?? "실제 답변 캡처"}`} className={styles.mediaFrame}>
          <button ref={imageButtonRef} type="button" className={styles.image} onClick={openImage} aria-label={`${item.label} 원본 크게 보기`}>
            <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes="(max-width: 767px) 92vw, 65vw" unoptimized loading="eager" onLoad={() => setLoadedItem(item.id)} />
            <span className={styles.zoom}><ZoomIn size={16} aria-hidden="true" /><span>크게 보기</span></span>
          </button>
          </DeviceFrame>
          </div>
        </div>}
      </div>
      <div className={styles.controls}>
        <p className={styles.count} aria-live={paused || reading || reducedMotion ? "polite" : "off"} aria-atomic="true"><strong>{String(page + 1).padStart(2, "0")}</strong><span>/ {String(items.length).padStart(2, "0")}</span><span>{item.subject} · {item.format}</span></p>
        <div className={styles.arrows} role="group" aria-label="시각 자료 넘기기">
          {!reducedMotion && <button type="button" className={styles.autoplay} onClick={() => setPaused(current => !current)} aria-label={paused ? "자동 전환 시작" : "자동 전환 멈추기"}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
          <button type="button" onClick={() => changePage(-1)} aria-label="이전 시각 자료"><ArrowLeft size={20} /></button><button type="button" onClick={() => changePage(1)} aria-label="다음 시각 자료"><ArrowRight size={20} /></button>
        </div>
      </div>
      <p className={styles.note}>실제 LearnCraft 응답에서 캡처했어요. 질문과 단원에 따라 답변과 그림은 달라질 수 있어요.</p>
    </div>
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="visual-dialog-title" onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} onClose={() => { setSelected(null); imageButtonRef.current?.focus({ preventScroll: true }); }}>
      {selected && <div className={styles.dialogContent}>
        <header><div><p>{selected.subject} · {selected.course}</p><h3 id="visual-dialog-title">{selected.label}</h3></div><button type="button" autoFocus aria-label="확대 이미지 닫기" onClick={() => dialogRef.current?.close()}><X size={22} /></button></header>
        <p className={styles.dialogQuestion}>“{selected.question}”</p>
        <div className={styles.dialogImage}><Image src={selected.image.original?.src ?? selected.image.src} alt={selected.image.alt} width={selected.image.original?.width ?? selected.image.width} height={selected.image.original?.height ?? selected.image.height} sizes="(max-width: 767px) 92vw, 1100px" unoptimized /></div>
        <p className={styles.dialogCaption}>{selected.caption}</p>
        {Boolean(selected.references?.length) && <p className={styles.dialogCaption}>설명 참고: {selected.references?.map((reference, index) => <span key={reference.url}>{index > 0 && " · "}<a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a></span>)}</p>}
        {selected.attribution && <p className={styles.dialogCaption}>{selected.attribution.title}<br />{selected.attribution.artist} · <a href={selected.attribution.sourceUrl} target="_blank" rel="noreferrer">Wikimedia Commons 원문</a> · <a href={selected.attribution.licenseUrl || selected.attribution.sourceUrl} target="_blank" rel="noreferrer">{selected.attribution.license}</a> · WebP 형식으로 변환</p>}
        {selected.subject === "한국사" && <p className={styles.dialogCaption}>시대 경계: <a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noreferrer">historical-basemaps (A. Ourednik, GPL-3.0)</a> · 학습용으로 단순화한 대략적인 경계예요.</p>}
      </div>}
    </dialog>
  </section>;
}
