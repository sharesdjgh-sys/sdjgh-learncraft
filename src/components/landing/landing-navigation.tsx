"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./landing.module.css";

const items = [
  { id: "how-it-works", label: "공부하는 방법", icon: "study", iconSize: 32 },
  { id: "visuals", label: "눈으로 이해하기", icon: "visuals", iconSize: 28 },
  { id: "comparison", label: "무엇이 다른가요?", icon: "compare", iconSize: 36 },
  { id: "getting-started", label: "처음이라면", icon: "start", iconSize: 26 },
];

export function LandingNavigation() {
  const navRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = items.map(({ id }) => document.getElementById(id));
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
      setActiveId(current?.id ?? null);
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

  return (
    <nav ref={navRef} className={styles.headerNav} aria-label="소개 페이지 메뉴">
      {items.map(({ id, label, icon, iconSize }) => (
        <a key={id} href={`#${id}`} className={styles.headerNavLink}
          aria-label={label} title={label} aria-current={activeId === id ? "location" : undefined}>
          <span className={styles.headerNavIcon} aria-hidden="true">
            <Image src={`/images/landing/navigation/${icon}.webp`} alt="" width={iconSize} height={iconSize}
              loading="eager" unoptimized draggable={false} />
          </span>
          <span className={styles.headerNavLabel}>{label}</span>
        </a>
      ))}
    </nav>
  );
}
