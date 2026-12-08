"use client";

import { useState } from "react";
import { AppWindow, Download, Share, X } from "lucide-react";
import { usePwaInstall } from "@/components/pwa/pwa-provider";

/** 모바일·태블릿 방문자에게 홈 화면 추가(또는 이미 설치된 앱 열기) 버튼을 함께 보여 줍니다. */
export function LandingInstallButton() {
  const { canInstall, install, installed, installedOnDevice } = usePwaInstall();
  const [showIosGuide, setShowIosGuide] = useState(false);

  if (installed || (!canInstall && !installedOnDevice)) return null;

  async function handleInstall() {
    const result = await install();
    if (result === "ios") setShowIosGuide(true);
  }

  return (
    <>
      {installedOnDevice ? (
        <a
          href="/learn?launch=pwa"
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-[14px] border border-white/30 bg-white/10 px-5 text-[.96rem] font-bold text-white transition hover:bg-white/18 min-[1024px]:hidden"
        >
          <AppWindow size={18} aria-hidden="true" />
          설치된 앱으로 열기
        </a>
      ) : (
        <button
          type="button"
          onClick={() => void handleInstall()}
          className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-[14px] border border-white/30 bg-white/10 px-5 text-[.96rem] font-bold text-white transition hover:bg-white/18 min-[1024px]:hidden"
        >
          <Download size={18} aria-hidden="true" />
          홈 화면에 추가
        </button>
      )}

      {showIosGuide && (
        <div
          className="fixed inset-0 z-[80] flex items-end bg-[#1f1938]/50 p-3 pt-[calc(3rem+env(safe-area-inset-top))] text-ink"
          role="presentation"
          onClick={() => setShowIosGuide(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="landing-ios-install-title"
            className="mx-auto w-full max-w-md rounded-[22px] border border-white/70 bg-surface px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-5 shadow-[var(--lift-3)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[.72rem] font-bold text-brand">IPHONE · IPAD</p>
                <h3 id="landing-ios-install-title" className="font-learning mt-1 text-lg font-bold text-ink">
                  홈 화면에 LearnCraft 추가
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                className="grid size-11 shrink-0 place-items-center rounded-[12px] text-ink-4"
                aria-label="설치 안내 닫기"
              >
                <X size={19} />
              </button>
            </div>
            <ol className="mt-5 space-y-3 text-[.88rem] leading-6 text-ink-3">
              <li className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand-soft font-bold text-brand">1</span>
                <span>
                  Safari 아래쪽의 <strong className="text-ink">공유</strong> 버튼{" "}
                  <Share size={16} className="mx-1 inline text-brand" aria-hidden="true" />을 누르세요.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand-soft font-bold text-brand">2</span>
                <span>
                  <strong className="text-ink">홈 화면에 추가</strong>를 선택하면 앱처럼 바로 열 수 있어요.
                </span>
              </li>
            </ol>
          </section>
        </div>
      )}
    </>
  );
}
