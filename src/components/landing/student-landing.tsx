import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenText, Plus } from "lucide-react";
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
  { text: "LearnCraft는 선택한 학년·과목·단원을 기준으로,", accent: true },
  { text: "이해를 돕는 설명과 확인 문제, 복습을 이어 줘요.", accent: true },
];

const questions = [
  { title: "무엇부터 물어보면 좋을까요?", lead: "‘이 개념을 쉽게 설명해 줘’처럼 시작해 보세요.", body: "질문을 길게 정리할 필요는 없어요. 무엇을 물을지 막막하면 학습 화면의 질문 예시를 골라도 좋아요." },
  { title: "설명이 어렵거나 답이 이상하면요?", lead: "어렵다면 ‘더 쉽게 설명’으로 다시 물어보세요.", body: "AI는 틀릴 수 있어요. 중요한 답은 교과서와 학교 공식 해설로 확인하고, 채점 기준은 담당 선생님의 안내를 따라 주세요." },
  { title: "휴대폰에서도 쓸 수 있나요?", lead: "네. 휴대폰 브라우저에서도 이용할 수 있어요.", body: "홈 화면에 추가하면 앱처럼 열 수 있어요. iPhone에서는 Safari의 공유 메뉴에서 ‘홈 화면에 추가’를 선택해 주세요." },
  { title: "좋은 설명을 다시 보려면요?", lead: "답변의 ‘북마크’를 눌러 저장해 두세요.", body: "학습 북마크에서 과목·단원별로 다시 찾을 수 있어요. 시험 전에는 저장한 설명을 꺼내 보며 복습해 보세요." },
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

        <section id="getting-started" className={cn(styles.shell, styles.gettingStarted)} aria-labelledby="start-title">
          <Reveal>
            <p className={styles.eyebrow}>LearnCraft가 처음이라면</p>
            <h2 id="start-title" className={styles.sectionTitle}>지금 배우는 단원에서,<br /><span className={styles.accentText}>첫 질문을 시작해요.</span></h2>
            <ol className={styles.startSteps}>
              <li><span aria-hidden="true">01</span><div><strong>내 계정으로 로그인해요</strong><p>안내받은 학번 또는 아이디와 비밀번호를 입력해요.</p></div></li>
              <li><span aria-hidden="true">02</span><div><strong>학년·과목·단원을 골라요</strong><p>학년·과목을 고른 뒤, 교과서 목차에서 단원을 선택해요.</p></div></li>
              <li><span aria-hidden="true">03</span><div><strong>막힌 부분을 내 말로 물어봐요</strong><p>‘여기가 왜 이렇게 되는지 모르겠어.’<br /> 궁금한 부분부터 편하게 적어 보세요.</p></div></li>
            </ol>
            <Link href="/login" className={cn(styles.textLink, styles.startLink)}>로그인하고 시작하기 <ArrowRight size={18} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className={styles.faqList} delay={100}>
            <h3 className={styles.faqLabel}>궁금한 점을 먼저 확인해요.</h3>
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

      <footer className={styles.footer}>
        <div className={cn(styles.shell, styles.footerInner)}>
          <div className={styles.footerBrand}>
            <Logo />
            <p>내 교과서와 학년에 맞춘 AI 튜터</p>
          </div>
          <div className={styles.footerSchool}>
            <Image src="/images/sdj-school-logo.webp" alt="서대전여자고등학교" width={1415} height={224} sizes="(max-width: 639px) 85vw, 320px" className={styles.footerSchoolLogo} />
          </div>
          <div className={styles.footerCredit}><p>만든 사람</p><span>디지털튜터 <strong>임성민</strong></span></div>
        </div>
      </footer>
    </div>
  );
}
