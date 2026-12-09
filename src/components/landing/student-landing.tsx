import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpenText, Check, ChevronRight, Plus } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { Comparison } from "./comparison";
import { FeatureStory } from "./feature-story";
import { Hero } from "./hero";
import { PencilCursor } from "./pencil-cursor";
import { LandingInstallButton } from "./landing-install-button";
import { Reveal, ScrollIntroText, ScrollProgressBar } from "./scroll-kit";
import { VisualShowcase } from "./visual-showcase";
import styles from "./landing.module.css";

const manifestoLines = [
  { text: "AI에게 물어봤는데, 오히려 더 헷갈린 적 있나요?" },
  { text: "설명은 길고 어렵고, 아직 안 배운 내용까지 나오니까요." },
  { text: "LearnCraft는 내가 배우는 교과서와 학년을 기준으로,", accent: true },
  { text: "우리가 이해할 수 있는 수준으로 설명해요.", accent: true },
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
      <PencilCursor />
      <a href="#main" className={styles.skipLink}>본문으로 건너뛰기</a>
      <header className={styles.header}>
        <div className={cn(styles.shell, styles.headerInner)}>
          <Logo />
          <nav className={styles.headerNav} aria-label="소개 페이지 메뉴">
            <a href="#how-it-works">공부하는 방법</a>
            <a href="#visuals">그림으로 보기</a>
            <a href="#comparison">무엇이 다른가요?</a>
            <a href="#getting-started">처음이라면</a>
          </nav>
          <Link href="/login" className={styles.headerLogin}>로그인 <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
        <ScrollProgressBar />
      </header>

      <main id="main" className={styles.main}>
        <Hero />

        <ScrollIntroText lines={manifestoLines} />

        <section className={cn(styles.shell, styles.learningBridge)} aria-labelledby="bridge-title">
          <Reveal className={styles.bridgeArt}>
            <span className={styles.artOrbit} aria-hidden="true" />
            <Image src="/images/landing/learning-notebook.webp" alt="" width={1000} height={1000}
              sizes="(max-width: 639px) 75vw, 360px" className={styles.notebookArt} />
            <span className={styles.artSticker}>배운 것을, 내 것으로.</span>
          </Reveal>
          <Reveal className={styles.bridgeCopy}>
            <p className={styles.eyebrow}>혼자 공부해도, 혼자 막히지 않게</p>
            <h2 id="bridge-title" className={styles.sectionTitle}>답만 읽고 넘기기엔,<br />내 공부니까.</h2>
            <p className={styles.bridgeDescription}>모르는 걸 묻는 순간부터 다시 풀어보는 순간까지.<br className="hidden sm:block" /> LearnCraft는 그 사이를 함께해요.</p>
            <ol className={styles.learningPath}>
              <li><span>01</span><strong>내 말로 묻고</strong><small>교과서 단원에서 출발</small></li>
              <li><span>02</span><strong>내 속도로 이해하고</strong><small>쉬운 설명과 시각 자료</small></li>
              <li><span>03</span><strong>내 것으로 만들기</strong><small>확인 문제와 북마크</small></li>
            </ol>
          </Reveal>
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
