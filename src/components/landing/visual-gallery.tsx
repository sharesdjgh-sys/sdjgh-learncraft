"use client";

import { useRef, useState } from "react";
import { Download, Sparkles, ZoomIn } from "lucide-react";
import { Markdown } from "@/components/ui/markdown";
import { landingVisuals, type LandingIllustrationDemo } from "./landing-data";
import { SpotlightCard } from "./interactive-primitives";
import styles from "./landing.module.css";

function IllustrationExhibit({ spec }: { spec: LandingIllustrationDemo }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [downloadError, setDownloadError] = useState("");

  function downloadJpeg() {
    const image = imageRef.current;
    if (!image?.naturalWidth) {
      setDownloadError("이미지가 아직 준비되지 않았어요. 잠시 후 다시 시도해 주세요.");
      return;
    }
    setDownloadError("");
    try {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("canvas unavailable");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0);
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/jpeg", 0.94);
      link.download = `${spec.title}.jpg`;
      link.click();
    } catch {
      setDownloadError("JPG로 저장하지 못했어요. 잠시 후 다시 시도해 주세요.");
    }
  }

  return (
    <figure className="rounded-[16px] border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[.94rem] font-bold text-ink">{spec.title}</p>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-brand/20 bg-brand-page px-3 py-1 text-[.74rem] font-bold text-brand-dark transition hover:bg-brand-soft"
        >
          <ZoomIn size={13} aria-hidden="true" /> 크게 보기 · 저장
        </button>
      </div>

      <div className="relative mx-auto mt-3 aspect-[4/3] w-full max-w-[680px]">
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-label={`${spec.title} 그림 확대`}
          aria-haspopup="dialog"
          title="클릭하여 확대"
          className="block h-full w-full cursor-zoom-in rounded-xl border border-line bg-[#faf9ff] p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imageRef}
            src={spec.src}
            alt={spec.description}
            className="h-full w-full rounded-xl object-contain"
          />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={spec.title}
        className="m-auto max-h-[95dvh] w-[96vw] max-w-[1280px] overflow-auto rounded-xl bg-surface p-4 text-ink backdrop:bg-black/70"
      >
        <div className="sticky top-0 z-10 mb-3 flex items-center justify-between gap-3 bg-surface py-2">
          <p className="min-w-0 truncate font-bold">{spec.title}</p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={downloadJpeg}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-brand/25 bg-brand-soft px-3 py-2 text-[.82rem] font-bold text-brand-dark transition hover:bg-brand-page sm:px-4"
            >
              <Download size={17} aria-hidden="true" />
              <span>이미지 저장</span>
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="min-h-11 cursor-pointer rounded-lg border border-line px-3 py-2 text-[.82rem] font-bold sm:px-4"
            >
              닫기
            </button>
          </div>
        </div>
        {downloadError && (
          <p role="alert" className="mb-3 rounded-lg bg-[var(--danger-page)] px-3 py-2 text-[.78rem] font-semibold text-danger">
            {downloadError}
          </p>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={spec.src} alt={spec.description} className="h-auto w-full rounded-lg" />
      </dialog>

      <details className="group mt-3 rounded-xl border border-line bg-surface-2">
        <summary className="cursor-pointer rounded-xl px-4 py-3 text-[.82rem] font-semibold text-ink-2 outline-none focus-visible:ring-2 focus-visible:ring-brand">
          그림의 글·핵심 개념 보기
        </summary>
        <div className="space-y-3 border-t border-line px-4 py-4 text-[.82rem] leading-7 text-ink-2">
          <dl className="space-y-2.5">
            {spec.sections.map((section) => (
              <div key={section.heading}>
                <dt className="font-semibold text-ink">{section.heading}</dt>
                <dd className="mt-0.5">{section.explanation}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="font-semibold text-ink">개념 사이의 관계</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {spec.connections.map((connection) => (
                <li key={connection}>{connection}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </figure>
  );
}

/** 다크 오로라 스튜디오 위에서 실제 LearnCraft 교과별 시각화 렌더러를 체험하는 갤러리 */
export function VisualGallery() {
  const [activeId, setActiveId] = useState(landingVisuals[0].id);
  const active = landingVisuals.find((item) => item.id === activeId) ?? landingVisuals[0];

  return (
    <section id="visual" className={`${styles.darkStudio} scroll-mt-20 py-24 sm:py-32`}>
      <div className={styles.darkStudioGrid} aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="max-w-[44rem]">
          <p className="inline-flex items-center gap-2 text-[.78rem] font-extrabold tracking-[.12em] text-violet-300">
            <Sparkles size={14} aria-hidden="true" />
            04 / VISUAL LEARNING STUDIO
          </p>
          <h2 className="font-learning mt-4 text-[2.1rem] font-bold leading-[1.24] tracking-[-0.048em] text-white sm:text-[3.1rem]">
            말로 안 되면,
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
              눈앞에서 바로 그려요.
            </span>
          </h2>
          <p className="mt-4 text-[1rem] leading-8 text-white/70 sm:text-[1.06rem]">
            그래프·도형·시대 지도·오선 악보가 이해에 필요하면 따로 부탁하지 않아도 답변에 함께 붙어요.
            아래는 스크린샷이 아니라 실제 LearnCraft 엔진이 지금 바로 그린 화면이에요.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-start lg:gap-10">
          {/* 좌측: 수직 스포트라이트 도구 목록 (모바일에서는 가로 스크롤 칩) */}
          <div
            role="tablist"
            aria-label="시각 자료 종류 선택"
            className="scrollbar-hidden -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {landingVisuals.map((item, idx) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  id={`visual-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="visual-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowDown" && event.key !== "ArrowRight" && event.key !== "ArrowUp" && event.key !== "ArrowLeft") return;
                    event.preventDefault();
                    const dir = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
                    const next = (idx + dir + landingVisuals.length) % landingVisuals.length;
                    setActiveId(landingVisuals[next].id);
                    document.getElementById(`visual-tab-${landingVisuals[next].id}`)?.focus();
                  }}
                  className={`group shrink-0 cursor-pointer rounded-[16px] border px-4 py-3.5 text-left transition-all lg:w-full lg:px-5 lg:py-4 ${
                    selected
                      ? "border-violet-400/50 bg-white/[0.11] text-white shadow-[0_14px_34px_-14px_rgba(124,92,255,0.55)]"
                      : "border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[.7rem] font-extrabold tracking-[.08em] ${selected ? "text-violet-300" : "text-white/45"}`}>
                      {String(idx + 1).padStart(2, "0")} · {item.subject}
                    </span>
                    <span
                      className={`hidden size-2 rounded-full transition-all lg:inline-block ${
                        selected ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-white/15"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <strong className="mt-1 block text-[1rem] font-bold tracking-[-0.02em]">{item.label}</strong>
                  <span className="mt-1 hidden text-[.8rem] leading-6 text-white/60 lg:block">{item.summary}</span>
                </button>
              );
            })}
          </div>

          {/* 우측: 다크 스포트라이트 프레임 안의 실제 렌더러 무대 */}
          <SpotlightCard dark className="p-2 sm:p-3">
            <div
              id="visual-panel"
              role="tabpanel"
              aria-labelledby={`visual-tab-${active.id}`}
              className="rounded-[18px] bg-surface p-5 text-ink sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
                <span className="rounded-full bg-brand-soft px-3 py-1 text-[.74rem] font-extrabold text-brand-dark">
                  {active.subject} · {active.label}
                </span>
                <span className="text-[.74rem] font-semibold text-ink-4">실제 LearnCraft 렌더러</span>
              </div>
              <p className="font-learning mt-4 text-[.98rem] leading-7 text-ink-2">{active.caption}</p>
              <div key={active.id} className="app-enter mt-4 min-h-[18rem]">
                {active.illustration ? (
                  <IllustrationExhibit spec={active.illustration} />
                ) : (
                  <Markdown>{active.markdown ?? ""}</Markdown>
                )}
              </div>
            </div>
          </SpotlightCard>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-[.9rem] leading-7 text-white/65">
          <strong className="text-white">그 밖에도</strong> 연표·관계도, 미술 작품·악기 같은 실제 사진 자료,
          영어·한문·일본어·중국어·체육까지 과목마다 이해에 필요한 그림이 답변에 함께 붙어요.
        </p>
      </div>
    </section>
  );
}
