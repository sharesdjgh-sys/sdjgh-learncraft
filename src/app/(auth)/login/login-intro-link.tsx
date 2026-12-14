"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./login-intro-link.module.css";

// The embedding context is fixed for the lifetime of this document.
const subscribe = () => () => {};
const isTopLevel = () => window.self === window.top;
const serverSnapshot = () => false;

export function LoginIntroLink() {
  const standalone = useSyncExternalStore(subscribe, isTopLevel, serverSnapshot);
  if (!standalone) return null;

  return (
    <Link href="/?preview=1" prefetch={false} className={styles.link}>
      <Image src="/images/landing/navigation/idea.webp" alt="" width={50} height={50} unoptimized />
      <span>LearnCraft 소개</span>
    </Link>
  );
}
