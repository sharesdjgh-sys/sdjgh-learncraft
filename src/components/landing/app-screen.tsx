import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { LandingScreen } from "./landing-data";
import styles from "./landing.module.css";

/** 실제 화면을 담는 틀: 브라우저 창(window) 또는 휴대폰(phone) */
export function DeviceFrame({
  variant = "window",
  label,
  className,
  children,
}: {
  variant?: "window" | "phone";
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  if (variant === "phone") {
    return <div className={cn(styles.phoneFrame, className)}>{children}</div>;
  }
  return (
    <div className={cn(styles.appWindow, className)}>
      <div className={styles.appChrome} aria-hidden="true">
        <span className={styles.chromeDot} />
        <span className={styles.chromeDot} />
        <span className={styles.chromeDot} />
        {label && <span className={styles.chromeLabel}>{label}</span>}
      </div>
      {children}
    </div>
  );
}

/** 실제 LearnCraft 화면 캡처 이미지 */
export function AppScreen({
  shot,
  sizes,
  className,
  imageClassName,
}: {
  shot: LandingScreen;
  sizes: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <DeviceFrame label={shot.label} className={className}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className={cn("block h-auto w-full", imageClassName)}
      />
    </DeviceFrame>
  );
}
