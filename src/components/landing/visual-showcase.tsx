"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, X, ZoomIn } from "lucide-react";
import captures from "@/data/landing-visual-captures.json";
import { cn } from "@/lib/utils";
import shared from "./landing.module.css";
import styles from "./visual-gallery.module.css";
import { LessonDiagram } from "./lesson-diagram";

type CapturedVisual = {
  id: string; subject: string; label: string; caption: string; question: string;
  course: string; unit: string; capturedAt: string; format?: string;
  references?: { title: string; url: string }[];
  attribution?: { artist: string; title: string; sourceUrl: string; license: string; licenseUrl: string };
  image: { src: string; alt: string; width: number; height: number; original?: { src: string; width: number; height: number } };
};
// Keep the captured prompts and original assets separate from the edited exhibit.
const lessons = [
  { id: "english-location-0", title: ["제주도에 갔다면,", "지금은 어디에 있을까?"], takeaway: "has been to는 다녀왔다는 뜻이에요. has gone to는 그곳으로 떠나 아직 돌아오지 않았다는 뜻이죠.", cue: "사진을 든 손과 여행 가방을 비교해 보세요." },
  { id: "science-evaporation-0", title: ["땀이 마르면", "왜 시원해질까?"], takeaway: "땀이 수증기로 바뀌려면 열이 필요해요. 그 열을 피부에서 가져가니까 피부가 시원해져요.", cue: "빨간 화살표를 따라 열이 어디로 가는지 보세요." },
  { id: "korean-sound-0", title: ["‘국물’이라고 쓰고", "왜 [궁물]로 읽을까?"], takeaway: "뒤에 오는 ㅁ의 영향으로 받침 ㄱ이 ㅇ으로 바뀌어요. 이렇게 콧소리로 바뀌는 현상을 비음화라고 해요.", cue: "‘박물관’도 소리 내어 읽어 보세요.", diagram: "pronunciation" },
  { id: "history-capital-0", title: ["장수왕은 왜 수도를", "평양으로 옮겼을까?"], takeaway: "국내성보다 남쪽에 있는 평양으로 수도를 옮기면, 한강 유역으로 나아가기 유리했어요.", cue: "국내성, 평양, 한강 유역을 차례로 짚어 보세요." },
  { id: "math-vertex-0", title: ["y = −x² + 4x + 1", "가장 높은 점은 어디일까?"], takeaway: "그래프가 올라가다 다시 내려가기 시작하는 점이 꼭짓점이에요. x가 2일 때, y는 가장 큰 값인 5가 돼요.", cue: "꼭짓점에서 왼쪽으로 점선을 따라가 보세요.", diagram: "vertex" },
  { id: "art-ssireum-0", title: ["김홍도의 〈씨름〉,", "왜 가운데에 눈이 갈까?"], takeaway: "위아래에 모인 구경꾼들이 두 씨름꾼을 둥글게 둘러싸고 있어요. 사람들의 시선도 가운데로 모이죠.", cue: "구경꾼이 바라보는 곳을 따라가 보세요." },
  { id: "social-movie-cost-0", title: ["영화표는 만 원인데,", "기회비용은 3만 원?"], takeaway: "영화 대신 아르바이트로 2만 원을 벌 수 있었다면, 쓴 돈 1만 원에 벌지 못한 2만 원도 더해야 해요.", cue: "돈을 낸 부분과 포기한 부분을 나눠 보세요.", diagram: "cost" },
  { id: "music-rhythm-0", title: ["음표가 두 배인데,", "어떻게 똑같이 네 박일까?"], takeaway: "4분의 4박자에서 4분음표 하나는 한 박이에요. 8분음표는 반 박이라서 두 개가 모여야 한 박이 돼요.", cue: "한 박에 한 번씩, 그다음엔 두 번씩 손뼉을 쳐 보세요.", diagram: "rhythm" },
] as const;

const items = lessons.map(lesson => {
  const capture = captures.find(entry => entry.id === lesson.id);
  if (!capture) throw new Error(`Missing landing capture: ${lesson.id}`);
  return { ...capture as CapturedVisual, ...lesson, diagram: "diagram" in lesson ? lesson.diagram : undefined };
});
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
  const [loadedItem, setLoadedItem] = useState("");
  const [failedItem, setFailedItem] = useState("");
  const item = items[page];
  const [hovering, setHovering] = useState(false);
  const autoPlaying = inView && tabVisible && !reducedMotion && !paused && !hovering && !selected && (!!item.diagram || loadedItem === item.id || failedItem === item.id);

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
  }, [autoPlaying, page]);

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
      if (neighbor && !neighbor.diagram && neighbor.id !== item.id) {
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
    setPaused(true);
    setDirection(index >= page ? 1 : -1);
    setPage(index);
  }
  function changePage(value: number) {
    setPaused(true);
    setDirection(value);
    setPage(current => (current + value + items.length) % items.length);
  }
  function openImage() {
    setPaused(true);
    setSelected(item);
    dialogRef.current?.showModal();
  }

  return <section ref={sectionRef} id="visuals" aria-labelledby="visual-title" className={styles.showcase}>
    <div className={cn(shared.shell, styles.inner)}>
      <header className={styles.heading}>
        <h2 id="visual-title">눈으로 이해하는 공부</h2>
        <div className={styles.arrows} role="group" aria-label="시각 자료 넘기기">
          {!reducedMotion && <button type="button" onClick={() => { setHovering(false); setPaused(current => !current); }} aria-label={paused ? "자동 전환 시작" : "자동 전환 멈추기"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
          <button type="button" onClick={() => changePage(-1)} aria-label="이전 시각 자료"><ArrowLeft size={21} /></button>
          <button type="button" onClick={() => changePage(1)} aria-label="다음 시각 자료"><ArrowRight size={21} /></button>
        </div>
      </header>
      <div ref={filtersRef} className={styles.filters} role="group" aria-label="시각 자료 과목 선택">
        {items.map((value, index) => <button key={value.id} type="button" aria-pressed={index === page} onClick={() => changeSubject(index)}>
          {value.subject}
          {index === page && autoPlaying && <span className={styles.timer} style={{ animationDuration: `${slideDuration}ms` }} />}
        </button>)}
      </div>
      <div className={styles.viewport} role="group" aria-roledescription="캐러셀" aria-label="과목별 학습 예시"
        onMouseMove={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
        onFocusCapture={() => setPaused(true)}>
        <div key={item.id} className={styles.page} data-direction={direction < 0 ? "back" : "forward"}>
          <div className={styles.copy} aria-live={paused || reducedMotion ? "polite" : "off"}>
            <p className={styles.course}>{item.course} · {item.unit.split(" / ")[0]}</p>
            <h3>{item.title[0]}<br /><span>{item.title[1]}</span></h3>
            <p className={styles.caption} data-learning-takeaway>{item.takeaway}</p>
            <p className={styles.cue}>{item.cue}</p>
          </div>
          <button ref={imageButtonRef} type="button" className={styles.image} onClick={openImage} aria-label={`${item.subject} 실제 질문과 원본 자료 보기`}>
            {item.diagram ? <LessonDiagram name={item.diagram} /> :
              failedItem === item.id ? <span>{item.image.alt}</span> :
              <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} unoptimized loading="eager"
                onLoad={() => setLoadedItem(item.id)} onError={() => setFailedItem(item.id)} />}
            <span className={styles.zoom}><ZoomIn size={16} aria-hidden="true" />원본 보기</span>
          </button>
        </div>
      </div>
      <div className={styles.note}>
        <p>실제 LearnCraft 답변을 바탕으로 질문과 설명을 다듬었어요.{item.diagram && " 그림은 이해를 돕기 위해 다시 그렸어요."}</p>
        {item.attribution && <a href={item.attribution.sourceUrl} target="_blank" rel="noreferrer">{item.attribution.artist} · {item.attribution.license}</a>}
      </div>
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
