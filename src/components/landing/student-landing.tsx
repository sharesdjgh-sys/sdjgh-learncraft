import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpenText, Check, ChevronRight, Plus } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { Comparison } from "./comparison";
import { FeatureStory } from "./feature-story";
import { Hero } from "./hero";
import { LandingNavigation } from "./landing-navigation";
import { LandingInstallButton } from "./landing-install-button";
import { Reveal, ScrollIntroText, ScrollProgressBar } from "./scroll-kit";
import { VisualShowcase } from "./visual-showcase";
import styles from "./landing.module.css";

const manifestoLines = [
  { text: "AI는 많은 것을 알지만, 내가 어디까지 배웠는지는 몰라요." },
  { text: "그래서 설명이 길고 어렵고, 안 배운 내용까지 나오죠." },
  { text: "LearnCraft는 내가 배우는 교과서와 학년을 기준으로,", accent: true },
  { text: "우리가 쉽게 이해할 수 있는 방법으로 설명해요.", accent: true },
];

const questions = [
  { title: "처음인데, 뭘 물어보면 좋을까요?", body: "로그인한 뒤 학년·과목·단원을 골라 보세요. 학습 화면의 질문 예시로 시작해도 좋아요. ‘이 개념을 쉽게 설명해 줘’처럼 지금 궁금한 것을 편하게 적어보세요." },
  { title: "설명이 너무 어렵거나 답이 이상하면요?", body: "어려운 설명은 ‘더 쉽게 설명’으로 다시 물어보세요. AI는 틀릴 수 있으니 중요한 답은 교과서와 학교 공식 해설을 함께 확인해 주세요. 채점 기준은 담당 선생님 안내가 우선이에요." },
  { title: "휴대폰에서도 쓸 수 있나요?", body: "네. 휴대폰 브라우저에서도 이용할 수 있어요. 홈 화면에 추가하면 앱처럼 열 수 있고, iPhone은 Safari의 공유 메뉴에서 ‘홈 화면에 추가’를 선택하면 돼요." },
  { title: "나중에 다시 보려면 어떻게 하나요?", body: "답변의 북마크 버튼을 눌러 직접 저장해 주세요. 학습 북마크에서 과목과 단원별로 찾아볼 수 있어요. 하루에 질문할 수 있는 남은 횟수는 학습 화면에서 확인할 수 있어요." },
];

export function StudentLanding() {
  return (
    <div className={cn(styles.page, "min-h-dvh")}>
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

        <section className={styles.learningBridgeSection} aria-labelledby="bridge-title">
          <div className={cn(styles.shell, styles.learningBridge)}>
            <Reveal className={styles.bridgeArt}>
              <span className={styles.artOrbit} aria-hidden="true" />
              <Image src="/images/landing/learning-notebook.webp" alt="" width={1000} height={1000}
                sizes="(max-width: 639px) 75vw, 360px" className={styles.notebookArt} />
              <span className={styles.artSticker}>묻고, 풀고, 다시 보고.</span>
            </Reveal>
            <Reveal className={styles.bridgeCopy}>
              <p className={styles.eyebrow}>혼자 공부해도, 혼자 막히지 않게</p>
              <h2 id="bridge-title" className={styles.sectionTitle}>‘알 것 같아’에서,<br />‘혼자 풀 수 있어’까지.</h2>
              <p className={styles.bridgeDescription}>내 학년과 과목, 공부할 단원을 고른 뒤 궁금한 것을 물어보세요.<br className="hidden sm:block" /> 확인 문제로 이해를 점검하고, 필요한 설명은 저장해 다시 꺼내 보세요.</p>
              <ol className={styles.learningPath}>
                <li><span>01</span><strong>학년·과목 고르기</strong><small>내가 공부할 과목부터</small></li>
                <li><span>02</span><strong>단원 고르기</strong><small>교과서 목차에서 선택</small></li>
                <li><span>03</span><strong>궁금한 내용 묻기</strong><small>어려우면 더 쉽게</small></li>
                <li><span>04</span><strong>확인 문제 풀기</strong><small>힌트로 이해를 점검</small></li>
                <li><span>05</span><strong>북마크로 복습</strong><small>저장한 설명 다시 보기</small></li>
              </ol>
            </Reveal>
          </div>
        </section>

        <FeatureStory />
        <VisualShowcase />
        <Comparison />

        <section id="getting-started" className={cn(styles.shell, styles.gettingStarted)} aria-labelledby="start-title">
          <Reveal>
            <p className={styles.eyebrow}>준비는 간단해요</p>
            <h2 id="start-title" className={styles.sectionTitle}>처음이어도,<br />이렇게 시작해요.</h2>
            <ol className={styles.startSteps}>
              <li><span>1</span><div><strong>학교 계정으로 로그인</strong><p>학교에서 받은 학번 또는 아이디를 준비해요.</p></div></li>
              <li><span>2</span><div><strong>오늘 공부할 단원 선택</strong><p>학년과 과목을 고르고 교과서 목차를 찾아요.</p></div></li>
              <li><span>3</span><div><strong>궁금한 것 하나 질문</strong><p>어디서 막혔는지 한 문장으로 시작하면 돼요.</p></div></li>
            </ol>
            <Link href="/login" className={styles.textLink}>내 단원으로 시작하기 <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className={styles.faqList} delay={100}>
            <p className={styles.faqLabel}>미리 궁금할 것들</p>
            {questions.map(({ title, body }, index) => (
              <details key={title} className={styles.faqItem} open={index === 0}>
                <summary>{title}<Plus size={18} aria-hidden="true" /></summary>
                <p>{body}</p>
              </details>
            ))}
            <p className={styles.faqNote}><BookOpenText size={16} aria-hidden="true" /> AI의 설명은 학습을 돕는 참고 자료예요.</p>
          </Reveal>
        </section>

        <section className={styles.finale} aria-labelledby="finale-title">
          <div className={styles.finaleGlow} aria-hidden="true" />
          <div className={cn(styles.shell, styles.finaleInner)}>
            <Reveal>
              <p className={styles.finaleEyebrow}>이제, 나의 공부를 시작할 시간</p>
              <h2 id="finale-title" className={styles.displayTitle}>오늘의 “모르겠어”가<br />내일의 <span>“알겠어!”</span>로.</h2>
              <p className={styles.finaleDescription}>오늘 배운 것 중, 딱 하나만 물어보세요.</p>
              <div className={styles.finaleActions}>
                <Link href="/login" className={cn(styles.primaryCta, styles.primaryCtaLight)}>학교 계정으로 시작하기 <ArrowRight size={18} aria-hidden="true" /></Link>
                <LandingInstallButton />
              </div>
              <p className={styles.finaleNote}><Check size={14} aria-hidden="true" /> 우리 학교 교과서를 기준으로 · 나만의 속도로</p>
            </Reveal>
            <div className={styles.finaleGraphic} aria-hidden="true">
              <span className={styles.graphicQuestion}>?</span><ArrowDown size={30} /><span className={styles.graphicAnswer}>!</span>
              <span className={styles.graphicCaption}>질문이 이해로 바뀌는 곳</span>
            </div>
          </div>
        </section>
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
