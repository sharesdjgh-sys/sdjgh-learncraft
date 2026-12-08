import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, CircleAlert, Gauge, Minus, ShieldCheck, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { FeatureStory } from "./feature-story";
import { Hero } from "./hero";
import { LandingInstallButton } from "./landing-install-button";
import { Reveal, ScrollLitText, ScrollProgressBar } from "./scroll-kit";
import { VisualScroller } from "./visual-scroller";
import styles from "./landing.module.css";

const manifestoLines = [
  { text: "ChatGPT도, Gemini도 똑똑해요." },
  { text: "하지만 아직 안 배운 공식으로 풀고," },
  { text: "글만 길게 늘어놓고, 대화가 쌓이면 사라지죠." },
  { text: "LearnCraft는 처음부터 우리 학교 교과서와", accent: true },
  { text: "공부하는 흐름에 맞춰 만들었어요.", accent: true },
];

const compareRows: Array<{ label: string; generic: string; ours: string }> = [
  { label: "설명 범위", generic: "배우지 않은 공식도 섞여요", ours: "우리 학교 교과서 단원 안에서" },
  { label: "설명 수준", generic: "매번 말로 요청해야 해요", ours: "4단계 선택 + 더 쉽게·더 깊게" },
  { label: "시각 자료", generic: "대부분 글로만 설명해요", ours: "그래프·지도·도형·악보 자동 첨부" },
  { label: "이해 확인", generic: "문제를 따로 부탁해야 해요", ours: "확인 문제·단계별 힌트·즉시 채점" },
  { label: "복습", generic: "채팅 목록에 흩어져요", ours: "과목·단원별 북마크와 오답 노트" },
  { label: "기록", generic: "대화가 계속 쌓여요", ours: "일반 대화는 서버에 남기지 않아요" },
];

const promises: Array<{ title: string; body: string; icon: LucideIcon }> = [
  {
    title: "AI도 틀릴 수 있어요",
    body: "시험 정답과 채점 기준은 학교 공식 해설과 담당 선생님 안내가 우선이에요. 답이 다르면 조건과 풀이를 비교해 보고 선생님께 물어보세요.",
    icon: CircleAlert,
  },
  {
    title: "일반 대화는 서버에 남기지 않아요",
    body: "내가 직접 저장한 북마크·오답·성찰만 남아요. 나의 학습 기록과 분석은 나에게만 보여요.",
    icon: ShieldCheck,
  },
  {
    title: "하루 질문 횟수가 정해져 있어요",
    body: "모두가 안정적으로 쓸 수 있도록 하루 질문 횟수가 있어요. 남은 횟수는 학습 화면에서 언제든 확인할 수 있어요.",
    icon: Gauge,
  },
];

export function StudentLanding() {
  return (
    <div className={cn(styles.page, "min-h-dvh")}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        본문으로 건너뛰기
      </a>

      <header className={cn(styles.header, "fixed inset-x-0 top-0 z-50")}>
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
          <Logo />
          <Link
            href="/login"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-ink px-4.5 text-[.86rem] font-bold text-white transition-colors hover:bg-brand-dark"
          >
            로그인
          </Link>
        </div>
        <ScrollProgressBar />
      </header>

      <main id="main" className="pt-16">
        <Hero />

        <ScrollLitText lines={manifestoLines} />

        <FeatureStory />

        <VisualScroller />

        {/* 범용 AI와 비교 */}
        <section aria-labelledby="compare-title" className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-36">
          <Reveal>
            <p className={cn(styles.eyebrow, "text-brand")}>한눈에 비교</p>
            <h2 id="compare-title" className={cn(styles.sectionTitle, "mt-4")}>
              그냥 AI 말고,
              <br />
              <span className={styles.gradientText}>공부용 AI</span>가 필요한 이유.
            </h2>
          </Reveal>

          <div className={cn(styles.compareTable, "mt-12 sm:mt-16")}>
            <div className={styles.compareHead} aria-hidden="true">
              <span />
              <span>범용 AI</span>
              <span className="text-brand-dark">LearnCraft</span>
            </div>
            <dl>
              {compareRows.map((row, index) => (
                <Reveal key={row.label} delay={index * 70}>
                  <div className={styles.compareRow}>
                    <dt className="text-[.84rem] font-bold text-ink-4">{row.label}</dt>
                    <dd className="flex items-start gap-2 text-[.92rem] leading-6 text-ink-4">
                      <Minus size={16} className="mt-1 shrink-0 text-ink-5" aria-hidden="true" />
                      <span>
                        <span className="sr-only">범용 AI: </span>
                        {row.generic}
                      </span>
                    </dd>
                    <dd className="flex items-start gap-2 text-[.98rem] font-semibold leading-6 text-ink">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                        <Check size={13} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="sr-only">LearnCraft: </span>
                        {row.ours}
                      </span>
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* 약속 */}
        <section aria-labelledby="promise-title" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
            <Reveal>
              <p className={cn(styles.eyebrow, "text-brand")}>믿고 쓸 수 있도록</p>
              <h2 id="promise-title" className={cn(styles.sectionTitle, "mt-4")}>
                먼저 솔직하게
                <br />
                말씀드릴게요.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {promises.map(({ title, body, icon: Icon }, index) => (
                <Reveal key={title} delay={index * 90}>
                  <div className="h-full rounded-[22px] border border-line bg-canvas p-7">
                    <span className="grid size-11 place-items-center rounded-[14px] bg-surface text-brand shadow-[var(--lift-1)]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-[1.14rem] font-bold tracking-[-0.03em] text-ink">{title}</h3>
                    <p className="mt-2.5 text-[.92rem] leading-7 text-ink-3">{body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 마무리 */}
        <section className={styles.finale}>
          <div className={styles.finaleGlow} aria-hidden="true" />
          <div className="relative mx-auto max-w-[1180px] px-5 py-28 text-center sm:px-8 sm:py-40">
            <Reveal>
              <h2 className={cn(styles.displayTitle, "mx-auto text-white")}>
                오늘 막힌 것 하나,
                <br />
                지금 물어볼까요?
              </h2>
              <p className="mx-auto mt-6 max-w-[36rem] text-[1.02rem] leading-8 text-white/65">
                학교에서 받은 학번 또는 아이디로 로그인하면 바로 시작해요.
                {" "}
                <br className="hidden sm:block" />
                휴대폰에서는 홈 화면에 추가해 앱처럼 쓸 수 있어요.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <Link href="/login" className={cn(styles.primaryCta, styles.primaryCtaLight)}>
                  학습 시작하기
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <LandingInstallButton />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#0b0c18] pb-10 pt-12 text-[.84rem] text-white/55">
        <div className="mx-auto flex max-w-[1180px] flex-wrap px-5 sm:px-8 items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="flex h-11 items-center rounded-[12px] bg-white px-3">
              <Image src="/images/sdj-school-logo.webp" alt="서대전여자고등학교" width={177} height={28} className="h-7 w-auto" />
            </span>
            <div>
              <p className="font-bold text-white/90">서대전여자고등학교 · LearnCraft</p>
              <p className="mt-0.5">만든 사람 디지털튜터 임성민</p>
            </div>
          </div>
          <Link href="/login" className="inline-flex min-h-11 items-center gap-1 font-semibold text-white/75 transition-colors hover:text-white">
            선생님이신가요? 로그인 <ChevronRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
