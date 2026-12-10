import { AppVideo } from "./app-video";
import { studyFlowFilm } from "./landing-data";
import styles from "./landing.module.css";

/** A textbook concept becomes a paper illustration and a plain-language explanation. */
export function StudyFlowFilm() {
  return (
    <figure data-study-illustration>
      <AppVideo video={studyFlowFilm} showControls={false} className={styles.bridgeFilm} />
      <figcaption className={styles.studyIllustrationCaption}>
        어려운 개념도 내 눈높이에 맞춰,<br />그림으로 보고 쉬운 말로 이해해요.
      </figcaption>
    </figure>
  );
}
