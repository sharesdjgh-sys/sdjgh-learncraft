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
          <h2 id="finale-title" className={styles.title}>내 수준에서 시작해,<br /><span>내 말로 설명할 수 있도록.</span></h2>
          <p className={styles.description}>예습부터 복습까지, 나에게 맞춘 AI 학습.</p>
          <Link href="/login" className={styles.cta}>맞춤 학습 시작하기 <ArrowUpRight size={22} aria-hidden="true" /></Link>
        </div>
        <div className={styles.brand}>
          <AppVideo showControls={false} className={styles.film} video={{ src: "/images/learncraft-logo-animation.mp4", poster: "/images/learncraft-logo-animation-poster.webp", width: 1280, height: 720, label: "LearnCraft", description: "움직이는 LearnCraft 연필과 노트 로고" }} />
          <p>내 교과서와 학년에 맞춘 AI 튜터</p>
        </div>
      </div>
    </section>
  );
}
