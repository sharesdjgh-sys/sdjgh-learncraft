"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { ArrowRight } from "lucide-react";
import styles from "./landing.module.css";

/** 상단 헤더 하단에 현재 스크롤 위치를 2px 광택 바로 표시합니다. */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={styles.progressTrack} aria-hidden="true">
      <div ref={barRef} className={styles.progressBar} />
    </div>
  );
}

/** 마우스 커서를 따라 은은한 빛이 번지는 스포트라이트 카드 */
export function SpotlightCard({
  children,
  className = "",
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(event: ReactMouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot-alpha", "1");
  }

  function handleLeave() {
    ref.current?.style.setProperty("--spot-alpha", "0");
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`${dark ? styles.spotlightCardDark : styles.spotlightCard} ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/** 마우스 움직임에 따라 버튼이 살짝 따라오는 마그네틱 링크 CTA */
export function MagneticLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  variant?: "primary" | "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(event: ReactMouseEvent<HTMLAnchorElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  }

  function handleLeave() {
    if (ref.current) ref.current.style.transform = "translate3d(0, 0, 0)";
  }

  const toneClass =
    variant === "light"
      ? styles.magneticLight
      : variant === "dark"
        ? styles.magneticDark
        : styles.magneticPrimary;

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`${styles.magneticBtn} ${toneClass} group ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <ArrowRight
        size={18}
        className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}

/** 선택된 탭 뒤로 부드럽게 미끄러지는 애니메이티드 탭 바 */
export function SlidingTabs<T extends string>({
  items,
  activeId,
  onSelect,
  ariaLabel,
  tone = "light",
}: {
  items: Array<{ id: T; label: string; sub?: string }>;
  activeId: T;
  onSelect: (id: T) => void;
  ariaLabel: string;
  tone?: "light" | "dark";
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  useEffect(() => {
    const update = () => {
      const container = listRef.current;
      if (!container) return;
      const activeBtn = container.querySelector<HTMLButtonElement>(`[data-tab-id="${activeId}"]`);
      if (!activeBtn) return;
      setIndicator({
        left: activeBtn.offsetLeft,
        top: activeBtn.offsetTop,
        width: activeBtn.offsetWidth,
        height: activeBtn.offsetHeight,
        ready: true,
      });
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [activeId, items]);

  const isDark = tone === "dark";

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex max-w-full flex-wrap items-center gap-1 rounded-[15px] border p-1 ${
        isDark
          ? "border-white/12 bg-white/[0.05]"
          : "border-line bg-surface-2/90 shadow-[inset_0_1px_2px_rgba(32,34,56,0.04)]"
      }`}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute rounded-[11px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark
              ? "bg-white text-ink shadow-[0_8px_22px_rgba(0,0,0,0.35)]"
              : "bg-surface shadow-[0_4px_14px_rgba(46,43,90,0.12)] ring-1 ring-brand/15"
          }`}
          style={{
            left: indicator.left,
            top: indicator.top,
            width: indicator.width,
            height: indicator.height,
          }}
        />
      )}
      {items.map((item) => {
        const selected = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            data-tab-id={item.id}
            aria-selected={selected}
            onClick={() => onSelect(item.id)}
            className={`relative z-10 min-h-9 cursor-pointer rounded-[11px] px-3.5 py-1.5 text-[.82rem] font-bold transition-colors ${
              selected
                ? isDark
                  ? "text-ink"
                  : "text-brand-dark"
                : isDark
                  ? "text-white/65 hover:text-white"
                  : "text-ink-3 hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/** 스크롤 진행에 따라 문장이 차례로 선명해지는 텍스트 리빌 섹션 */
export function ScrollRevealText({ phrases }: { phrases: Array<{ text: string; accent?: boolean }> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [litCount, setLitCount] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduced) {
        setLitCount(phrases.length);
        return;
      }
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.78 - rect.top) / (rect.height + vh * 0.25);
      const ratio = Math.min(1, Math.max(0, raw));
      setLitCount(Math.max(1, Math.ceil(ratio * phrases.length)));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    raf = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [phrases.length]);

  return (
    <div ref={containerRef} className="mx-auto max-w-[980px] px-5 py-20 sm:px-8 sm:py-28">
      <p className="text-[.78rem] font-extrabold tracking-[.12em] text-brand">WHY LEARNCRAFT</p>
      <p className="font-learning mt-6 text-[1.72rem] font-bold leading-[1.52] tracking-[-0.04em] sm:text-[2.65rem] sm:leading-[1.46]">
        {phrases.map((phrase, index) => {
          const active = index < litCount;
          return (
            <span
              key={phrase.text}
              className={`${styles.revealPhrase} ${
                active
                  ? phrase.accent
                    ? "text-brand"
                    : "text-ink"
                  : "text-ink/15"
              }`}
            >
              {phrase.text}{" "}
            </span>
          );
        })}
      </p>
    </div>
  );
}

/** 화면에 들어오면 곡선 SVG 화살표와 첨삭 메모가 그려지는 펜 콜아웃 */
export function PenCallout({
  text,
  active,
  tone = "brand",
  className = "",
}: {
  text: string;
  active: boolean;
  tone?: "brand" | "coral";
  className?: string;
}) {
  const stroke = tone === "coral" ? "#e2473b" : "#6847e8";
  const badgeClass =
    tone === "coral"
      ? "border-[#f5c7c2] bg-[#fff5f4] text-[#c23125]"
      : "border-brand/25 bg-brand-page text-brand-dark";

  return (
    <div className={`pointer-events-none inline-flex items-center gap-2 ${active ? styles.penDrawn : ""} ${className}`}>
      <svg className={`${styles.penSvg} h-6 w-9 shrink-0 overflow-visible`} viewBox="0 0 42 26" aria-hidden="true">
        <path pathLength={1} d="M38 4 C 24 4, 14 10, 5 21" stroke={stroke} strokeWidth="2.2" />
        <path pathLength={1} d="M4 13 L5 22 L14 20" stroke={stroke} strokeWidth="2.2" />
      </svg>
      <span className={`${styles.penNote} rounded-full border px-3 py-1 text-[.75rem] font-bold shadow-sm ${badgeClass}`}>
        {text}
      </span>
    </div>
  );
}
