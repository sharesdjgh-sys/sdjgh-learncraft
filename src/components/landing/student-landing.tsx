import Image from "next/image";
import Link from "next/link";
import { ChevronRight, CircleAlert, Gauge, ShieldCheck, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { CompareSlider } from "./compare-slider";
import { HeroStage } from "./hero-stage";
import {
  MagneticLink,
  ScrollProgressBar,
  ScrollRevealText,
  SpotlightCard,
} from "./interactive-primitives";
import { LandingInstallButton } from "./landing-install-button";
import { StoryScrollytelling } from "./story-scrollytelling";
import { VisualGallery } from "./visual-gallery";
import styles from "./landing.module.css";

const navItems = [
  { href: "#compare", label: "GPT와 비교" },
  { href: "#textbook", label: "교과서 기준" },
  { href: "#level", label: "수준 맞춤" },
  { href: "#visual", label: "그림 학습" },
  { href: "#review", label: "복습 노트" },
];

const manifestoPhrases = [
  { text: "ChatGPT나 Gemini도 똑똑해요." },
  { text: "하지만 아직 안 배운 공식으로 풀고," },
  { text: "글만 길게 쏟아내고, 대화가 쌓이면 사라지죠." },
  { text: "LearnCraft는 처음부터", accent: true },
  { text: "우리 학교 교과서와 공부 흐름에 맞춰 설계했어요.", accent: true },
];

const promises: Array<{ num: string; title: string; body: string; icon: LucideIcon }> = [
  {
    num: "01",
    title: "AI도 틀릴 수 있어요",
    body: "시험 정답과 채점 기준은 학교 공식 해설과 담당 선생님 안내가 우선이에요. 답이 다르면 조건과 풀이를 먼저 비교해 보고 선생님께 물어보세요.",
    icon: CircleAlert,
  },
  {
    num: "02",
    title: "일반 대화는 서버에 남기지 않아요",
    body: "일반 질문과 답변 글은 서버에 저장하지 않아요. 내가 직접 저장한 북마크·오답·성찰만 남고, 나의 학습 기록과 분석은 나에게만 보여요.",
    icon: ShieldCheck,
  },
  {
    num: "03",
    title: "하루 질문 횟수가 정해져 있어요",
    body: "모두가 안정적으로 쓸 수 있도록 하루에 쓸 수 있는 질문 횟수가 있어요. 남은 횟수는 학습 화면에서 언제든 확인할 수 있어요.",
    icon: Gauge,
  },
];

export function StudentLanding() {
  return (
    <div className={`${styles.page} min-h-dvh`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        본문으로 건너뛰기
      </a>

      <header className={`${styles.header} sticky top-0 z-50`}>
        <div className="mx-auto flex h-16 max-w-[1220px] items-center gap-6 px-5 sm:px-8">
          <Logo />
          <nav aria-label="소개 메뉴" className="ml-auto hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-[10px] px-3 py-2 text-[.86rem] font-semibold text-ink-3 transition-colors hover:bg-surface hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Link
            href="/login"
            className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-[11px] bg-ink px-4 text-[.86rem] font-bold text-white transition-colors hover:bg-brand-dark lg:ml-2"
          >
            로그인
          </Link>
        </div>
        <ScrollProgressBar />
      </header>

      <main id="main">
        {/* 1. 시네마틱 3D 레이어 분해 히어로 무대 */}
        <HeroStage />

        {/* 2. 스크롤 텍스트 리빌 */}
        <section aria-label="LearnCraft를 만든 이유" className="border-t border-line bg-canvas">
          <ScrollRevealText phrases={manifestoPhrases} />
        </section>

        {/* 3. 드래그 전후 비교 슬라이더 (범용 AI vs LearnCraft) */}
        <CompareSlider />

        {/* 4. 스크롤 연동 고정 무대 (4단계 학습 여정 + 실제 인터랙션) */}
        <StoryScrollytelling />

        {/* 5. 다크 오로라 시각 자료 갤러리 */}
        <VisualGallery />

        {/* 6. AI와 공부할 때의 약속 (스포트라이트 카드) */}
        <section className="mx-auto max-w-[1220px] px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-[42rem]">
            <p className="text-[.78rem] font-extrabold tracking-[.1em] text-brand">05 / HONEST PROMISES</p>
            <h2 className="font-learning mt-3 text-[2rem] font-bold leading-[1.28] tracking-[-0.048em] text-ink sm:text-[2.7rem]">
              믿고 쓸 수 있도록,
              <br />
              먼저 솔직하게 말해요.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {promises.map(({ num, title, body, icon: Icon }) => (
              <SpotlightCard key={num} className="p-6">
                <div className="flex items-center justify-between">
                  <span className="figure text-[.82rem] font-extrabold text-brand">{num}</span>
                  <span className="grid size-10 place-items-center rounded-[12px] bg-brand-soft text-brand-dark">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-learning mt-5 text-[1.18rem] font-bold tracking-[-0.03em] text-ink">
                  {title}
                </h3>
                <p className="mt-2.5 text-[.9rem] leading-7 text-ink-3">{body}</p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* 7. 마무리 CTA */}
        <section className={`${styles.finaleSection} px-5 py-24 sm:px-8 sm:py-32`}>
          <div className="relative z-10 mx-auto max-w-[1220px]">
            <p className="text-[.78rem] font-extrabold tracking-[.12em] text-violet-300">READY TO LEARN</p>
            <h2 className="font-learning mt-4 text-[2.3rem] font-bold leading-[1.22] tracking-[-0.05em] text-balance sm:text-[3.7rem]">
              오늘 막힌 것 하나만
              <br />
              물어볼까요?
            </h2>
            <p className="mt-5 max-w-[33rem] text-[1rem] leading-8 text-white/70 sm:text-[1.08rem]">
              학교에서 받은 학번 또는 아이디로 로그인하면 바로 시작해요.
              휴대폰에서는 홈 화면에 추가해 앱처럼 열 수 있어요.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticLink href="/login" variant="light">
                학습 시작하기
              </MagneticLink>
              <LandingInstallButton />
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-[#0c0e1b] px-5 pb-8 pt-12 text-[.84rem] text-white/60 sm:px-8">
        <div className="relative z-10 mx-auto max-w-[1220px]">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-8">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="flex h-11 items-center rounded-[12px] bg-white px-3">
                <Image
                  src="/images/sdj-school-logo.webp"
                  alt="서대전여자고등학교"
                  width={177}
                  height={28}
                  className="h-7 w-auto"
                />
              </span>
              <div>
                <p className="font-bold text-white">서대전여자고등학교 · LearnCraft</p>
                <p className="mt-0.5 text-white/55">만든 사람 디지털튜터 임성민</p>
              </div>
            </div>

            <Link
              href="/login"
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-white/80 transition-colors hover:text-white"
            >
              선생님이신가요? 로그인 <ChevronRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4">
            <p className={styles.footerWordmark} aria-hidden="true">
              LearnCraft
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
