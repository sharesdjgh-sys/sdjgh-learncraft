"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import styles from "./landing-navigation.module.css";

const items = [
  { id: "why-learncraft", label: "LearnCraft란?", icon: "idea", size: 38 },
  { id: "visuals", label: "과목별 예시", icon: "examples", size: 33 },
  { id: "how-it-works", label: "공부하는 방법", icon: "book", size: 39 },
  { id: "getting-started", label: "자주 묻는 질문", icon: "faq", size: 31 },
];

export function LandingNavigation() {
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = [...items.map(({ id }) => id), "learning-flow"].map(id => document.getElementById(id));
    let frame = 0;

    const update = () => {
      frame = 0;
      const headerBottom = navRef.current?.closest("header")?.getBoundingClientRect().bottom ?? 76;
      const readingLine = headerBottom + Math.min(160, window.innerHeight * 0.2);
      const current = sections.find((section) => {
        if (!section) return false;
        const bounds = section.getBoundingClientRect();
        return bounds.top <= readingLine && bounds.bottom > readingLine;
      });
      setActiveId(current?.id === "learning-flow" ? "why-learncraft" : current?.id ?? null);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    sections.forEach((section) => section && observer.observe(section));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 640px)");
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus({ preventScroll: true });
    };
    wide.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      wide.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <nav ref={navRef} className={styles.nav} aria-label="소개 페이지 메뉴">
      <button ref={toggleRef} type="button" className={styles.toggle}
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open}
        aria-controls="landing-links" onClick={() => setOpen(value => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <div id="landing-links" className={styles.links} data-open={open}>
        {items.map(({ id, label, icon, size }) => (
          <a key={id} href={`#${id}`} className={styles.link} data-icon={icon}
            aria-current={activeId === id ? "location" : undefined} onClick={() => setOpen(false)}>
            <span className={styles.icon} aria-hidden="true">
              <Image src={`/images/landing/navigation/${icon}.webp`} alt="" width={size} height={size}
                loading="eager" unoptimized draggable={false} />
            </span>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
