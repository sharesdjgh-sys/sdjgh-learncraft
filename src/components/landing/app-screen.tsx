import Image from "next/image";
import { cn } from "@/lib/utils";
import type { LandingScreen } from "./landing-data";
import styles from "./landing.module.css";

/** 실제 LearnCraft 화면 캡처를 브라우저 창 모양 틀에 담아 보여 줍니다. */
export function AppScreen({
  shot,
  sizes,
  preload = false,
  className,
  imageClassName,
  variant = "window",
}: {
  shot: LandingScreen;
  sizes: string;
  preload?: boolean;
  className?: string;
  imageClassName?: string;
  variant?: "window" | "phone";
}) {
  if (variant === "phone") {
    return (
      <figure className={cn(styles.phoneFrame, "m-0", className)}>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          preload={preload}
          className={cn("block h-auto w-full", imageClassName)}
        />
      </figure>
    );
  }

  return (
    <figure className={cn(styles.appWindow, "m-0", className)}>
      <div className={styles.appChrome} aria-hidden="true">
        <span className={styles.chromeDot} />
        <span className={styles.chromeDot} />
        <span className={styles.chromeDot} />
        <span className="ml-3 truncate text-[.74rem] font-semibold text-ink-4">{shot.label}</span>
      </div>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        preload={preload}
        className={cn("block h-auto w-full", imageClassName)}
      />
    </figure>
  );
}
