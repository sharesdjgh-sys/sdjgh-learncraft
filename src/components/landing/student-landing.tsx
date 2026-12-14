import Link from "next/link";
import { ArrowRight, BookOpenText, Plus } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { ClosingInvitation } from "./closing-invitation";
import { FeatureStory } from "./feature-story";
import { StudyFlowFilm } from "./study-flow-film";
import { Hero } from "./hero";
import { LandingNavigation } from "./landing-navigation";
import { LearningPath } from "./learning-path";
import { LandingScrollSnap } from "./landing-scroll-snap";
import { Reveal, ScrollIntroText, ScrollProgressBar, TextMarkerSweep } from "./scroll-kit";
import { VisualShowcase } from "./visual-showcase";
import styles from "./landing.module.css";

const manifestoLines = [
  { text: "AI의 설명이 정확해도, 나에게는 어려울 수 있어요." },
  { text: "낯선 용어나 아직 안 배운 내용이 나올 수 있으니까요." },
  { text: "LearnCraft는 내 학년과 교과서에 맞춰,", accent: true },
  { text: "지금 배우는 단원부터 쉽게 풀어 줘요.", accent: true },
];

const questions = [
  { title: "무엇부터 물어보면 좋을까요?", lead: "“파수꾼에 나오는 이리는 진짜로 있어?”", body: "책을 읽다가 걸린 부분을 이렇게 그대로 물어보세요. 말로 옮기기 어렵다면 단원의 질문 예시를 골라도 돼요." },
  { title: "다음 단원을 미리 공부해도 되나요?", lead: "네. 교과서 목차에서 다음 단원을 골라 보세요.", body: "‘이 단원을 배우기 전에 알아야 할 게 뭐야?’라고 물어보면 예습의 출발점을 잡을 수 있어요." },
  { title: "설명이 어렵거나 답이 이상하면요?", lead: "‘더 쉽게 설명’으로 다시 물어보세요.", body: "AI도 틀릴 수 있어요. 중요한 내용은 교과서나 학교 공식 해설로 확인하세요." },
  { title: "휴대폰에서도 쓸 수 있나요?", lead: "네. 휴대폰 브라우저에서 열어 보세요.", body: "자주 쓴다면 홈 화면에 추가해 두세요. iPhone은 Safari의 공유 메뉴에서 추가할 수 있어요." },
  { title: "좋은 설명을 다시 보려면요?", lead: "답변의 ‘북마크’를 눌러 저장해 두세요.", body: "학습 북마크에서 과목·단원별로 다시 찾을 수 있어요. 시험 전에는 저장한 설명을 꺼내 보며 복습해 보세요." },
];

export function StudentLanding({ isPreview }: { isPreview: boolean }) {
  return (
    <div data-landing-page className={cn(styles.page, "min-h-dvh")}>
      <LandingScrollSnap />
      <a href="#main" className={styles.skipLink}>본문으로 건너뛰기</a>
      <header className={styles.header}>
        <div className={cn(styles.shell, styles.headerInner)}>
          <Logo href={isPreview ? "#main" : "/"} />
          <LandingNavigation />
          <Link href="/login" prefetch={false} className={styles.headerLogin}>로그인 <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ScrollProgressBar />
      </header>

      <main id="main" className={styles.main}>
        <Hero isPreview={isPreview} />

        <ScrollIntroText lines={manifestoLines} />

        <section id="learning-flow" className={styles.learningBridgeSection} aria-labelledby="bridge-title">
          <div className={cn(styles.shell, styles.learningBridge)}>
            <Reveal className={styles.bridgeArt}>
              <StudyFlowFilm />
            </Reveal>
            <Reveal className={styles.bridgeCopy}>
              <p className={styles.eyebrow}>혼자 공부해도, 혼자 막히지 않게</p>
              <h2 id="bridge-title" className={styles.sectionTitle}>‘알 것 같아’에서,<br />‘<TextMarkerSweep>혼자 풀 수 있어</TextMarkerSweep>’까지.</h2>
              <p className={styles.bridgeDescription}>내 학년과 과목, 공부할 단원을 고른 뒤 궁금한 것을 물어보세요.<br className="hidden sm:block" /> 확인 문제로 이해를 점검하고, 필요한 설명은 저장해 다시 꺼내 보세요.</p>
              <LearningPath />
            </Reveal>
          </div>
        </section>

        <VisualShowcase />
        <FeatureStory />

        <section id="getting-started" className={cn(styles.shell, styles.gettingStarted)} aria-labelledby="start-title">
          <Reveal>
            <p className={styles.eyebrow}>LearnCraft가 처음이라면</p>
            <h2 id="start-title" className={styles.sectionTitle}>어디서부터 <br className="hidden sm:block" /><span className={styles.accentText}>시작하면 될까요?</span></h2>
            <p className={styles.startHint}>학교에서 안내받은 학번 또는 아이디로 로그인하고,<br className="hidden xl:block" /> 오늘 공부할 단원을 골라 보세요.</p>
            <Link href="/login" prefetch={false} className={cn(styles.textLink, styles.startLink)}>로그인하고 시작하기 <ArrowRight size={18} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className={styles.faqList} delay={100}>
            {questions.map(({ title, lead, body }, index) => (
              <details key={title} name="learncraft-start-faq" className={styles.faqItem} open={index === 0}>
                <summary><span className={styles.faqQuestionMark} aria-hidden="true">Q.</span><span>{title}</span><Plus size={18} aria-hidden="true" /></summary>
                <div className={styles.faqAnswer}>
                  <span className={styles.faqAnswerMark} aria-hidden="true">A.</span>
                  <div><p><strong>{lead}</strong></p><p>{body}</p></div>
                </div>
              </details>
            ))}
            <p className={styles.faqNote}><BookOpenText size={16} aria-hidden="true" /> AI의 설명은 학습을 돕는 참고 자료예요.</p>
          </Reveal>
        </section>

        <ClosingInvitation />
      </main>
    </div>
  );
}
