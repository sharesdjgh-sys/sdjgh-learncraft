import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenText, ChevronRight, Plus } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { Comparison } from "./comparison";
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
  { text: "LearnCraft는 선택한 학년·과목·단원을 기준으로,", accent: true },
  { text: "이해를 돕는 설명과 확인 문제, 복습을 이어 줘요.", accent: true },
];

const questions = [
  { title: "무엇부터 물어봐야 할지 모르겠어요.", body: "‘이 개념을 쉽게 설명해 줘’, ‘이 둘은 뭐가 달라?’처럼 수업에서 헷갈렸던 부분을 물어보세요. 질문을 길게 정리할 필요는 없어요. 학습 화면에 나오는 질문 예시로 시작해도 좋아요." },
  { title: "설명이 너무 어렵거나 답이 이상하면요?", body: "어려운 설명은 ‘더 쉽게 설명’으로 다시 물어보세요. AI는 틀릴 수 있으니 중요한 답은 교과서와 학교 공식 해설을 함께 확인해 주세요. 채점 기준은 담당 선생님 안내가 우선이에요." },
  { title: "휴대폰에서도 쓸 수 있나요?", body: "네. 휴대폰 브라우저에서도 이용할 수 있어요. 홈 화면에 추가하면 앱처럼 열 수 있고, iPhone은 Safari의 공유 메뉴에서 ‘홈 화면에 추가’를 선택하면 돼요." },
  { title: "이해한 내용을 나중에 다시 보고 싶어요.", body: "다시 보고 싶은 답변에서 ‘북마크’를 눌러 주세요. 학습 북마크에 모인 설명을 과목·단원별로 찾아볼 수 있어요. 시험 전에는 저장한 설명을 꺼내 보며 복습해 보세요." },
];

export function StudentLanding() {
  return (
    <div data-landing-page className={cn(styles.page, "min-h-dvh")}>
      <LandingScrollSnap />
      <a href="#main" className={styles.skipLink}>본문으로 건너뛰기</a>
      <header className={styles.header}>
        <div className={cn(styles.shell, styles.headerInner)}>
          <Logo />
          <LandingNavigation />
          <Link href="/login" className={styles.headerLogin}>로그인 <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
        <ScrollProgressBar />
      </header>

      <main id="main" className={styles.main}>
        <Hero />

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

        <FeatureStory />
        <VisualShowcase />
        <Comparison />

        <section id="getting-started" className={cn(styles.shell, styles.gettingStarted)} aria-labelledby="start-title">
          <Reveal>
            <p className={styles.eyebrow}>LearnCraft가 처음이라면</p>
            <h2 id="start-title" className={styles.sectionTitle}>지금 배우는 단원에서,<br /><span className={styles.accentText}>첫 질문을 시작해요.</span></h2>
            <ol className={styles.startSteps}>
              <li><span>1</span><div><strong>내 계정으로 로그인해요</strong><p>학교에서 안내받은 학번 또는 아이디와 비밀번호를 입력해요.</p></div></li>
              <li><span>2</span><div><strong>학년·과목·단원을 골라요</strong><p>내 학년과 과목을 고른 뒤, 교과서 목차에서 지금 배우는 단원을 선택해요.</p></div></li>
              <li><span>3</span><div><strong>막힌 부분을 내 말로 물어봐요</strong><p>‘여기가 왜 이렇게 되는지 모르겠어.’ 궁금한 부분부터 편하게 적어 보세요.</p></div></li>
            </ol>
            <Link href="/login" className={styles.textLink}>로그인하고 시작하기 <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className={styles.faqList} delay={100}>
            <p className={styles.faqLabel}>처음 사용할 때 궁금한 점</p>
            {questions.map(({ title, body }, index) => (
              <details key={title} className={styles.faqItem} open={index === 0}>
                <summary>{title}<Plus size={18} aria-hidden="true" /></summary>
                <p>{body}</p>
              </details>
            ))}
            <p className={styles.faqNote}><BookOpenText size={16} aria-hidden="true" /> AI의 설명은 학습을 돕는 참고 자료예요.</p>
          </Reveal>
        </section>

        <ClosingInvitation />
      </main>

      <footer className={styles.footer}>
        <div className={cn(styles.shell, styles.footerInner)}>
          <div className={styles.footerSchool}>
            <Image src="/images/sdj-school-logo.webp" alt="서대전여자고등학교" width={177} height={28} className="h-7 w-auto" />
            <div><p>서대전여자고등학교 · LearnCraft</p><small>만든 사람 디지털튜터 임성민</small></div>
          </div>
          <Link href="/login">선생님 로그인 <ChevronRight size={15} aria-hidden="true" /></Link>
        </div>
      </footer>
    </div>
  );
}
