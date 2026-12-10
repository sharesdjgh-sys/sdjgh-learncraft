import Image from "next/image";
import { FirstQuestion } from "./first-question";
import styles from "./closing-invitation.module.css";

export function ClosingInvitation() {
  return (
    <section id="start-learning" className={styles.section} aria-labelledby="finale-title">
      <Image src="/images/landing/finale-study-desk.webp" alt="" fill sizes="100vw" className={styles.backdrop} />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>이번엔, 내 공부로.</p>
          <h2 id="finale-title" className={styles.title}>지금, 뭐가<br /><span>헷갈리나요?</span></h2>
          <p className={styles.description}>어려운 개념도 내 눈높이에 맞춰,<br />그림으로 보고 쉬운 말로 이해해요.</p>
          <p className={styles.handoff}>적어 둔 질문은 로그인 뒤에도 이어져요.</p>
        </div>
        <FirstQuestion />
      </div>
    </section>
  );
}
