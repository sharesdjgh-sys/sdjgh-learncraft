import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppVideo } from "./app-video";
import aurora from "./hero-concept.module.css";
import styles from "./closing-scene.module.css";

export function ClosingInvitation() {
  return (
    <section id="start-learning" className={styles.section} aria-labelledby="finale-title">
      <div className={`${aurora.aurora} ${styles.aurora}`} aria-hidden="true"><div className={aurora.auroraRibbons} /></div>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>LearnCraft와 함께</p>
          <h2 id="finale-title" className={styles.title}>내 수준에서 시작해,<br /><span>내 말로<svg viewBox="0 0 180 18" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14Q74 1 175 7Q119 8 87 15" /></svg></span> 설명할 수 있도록.</h2>
          <p className={styles.description}>내일 배울 단원도, 오늘 헷갈린 문제도.<br />내 교과서에 맞춘 AI 튜터와 함께 공부해요.</p>
          <Link href="/login" prefetch={false} className={styles.cta}>맞춤 학습 시작하기 <ArrowUpRight size={22} aria-hidden="true" /></Link>
        </div>
        <div className={styles.brand}>
          <AppVideo showControls={false} className={styles.film} video={{ src: "/images/learncraft-logo-animation.mp4", poster: "/images/learncraft-logo-animation-poster.webp", width: 1280, height: 720, label: "LearnCraft", description: "움직이는 LearnCraft 연필과 노트 로고" }} />
        </div>
      </div>
      <footer className={styles.footer}>
        <Image src="/images/sdj-school-logo.webp" alt="서대전여자고등학교" width={1415} height={224} sizes="(max-width: 639px) 210px, 280px" />
        <p>만든 사람 <span>디지털튜터 <strong>임성민</strong></span></p>
      </footer>
    </section>
  );
}
