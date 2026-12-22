import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource/noto-serif-kr/600.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Header } from "@/features/shell/header";
import { UpdateNotice } from "@/features/shell/update-notice";
import { pageMeta, siteName, siteUrl } from "@/lib/site";

const description = "실버 팰리스 캐릭터 도감, 추천 파티, 뽑기 확률 계산기, 전투 사이클과 초보자 공략을 출처와 함께 제공하는 비공식 팬 사이트.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMeta("실버 팰리스 공략·데이터베이스", description, "/"),
  title: { default: `실버 팰리스 공략·데이터베이스 | ${siteName}`, template: `%s | ${siteName}` },
};
export const viewport: Viewport = { themeColor: "#0d111b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <a href="#main" className="sr-only z-50 bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">본문으로 건너뛰기</a>
        <Header />
        <UpdateNotice />
        <main id="main" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-7xl px-4 py-8 outline-none sm:py-10">{children}</main>
        <footer className="mt-16 border-t border-line bg-panel">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm text-muted md:grid-cols-[2fr_1fr]">
            <div className="space-y-2">
              <p className="font-display text-xl font-semibold text-gold">SILVER ARCHIVE</p>
              <p>엘리멘타와 무관한 비공식 팬 사이트입니다. 게임 이름과 등장 요소의 권리는 각 권리자에게 있습니다. 공식 일러스트는 사용하지 않으며, 문장과 지도는 직접 만든 그림입니다.</p>
              <p>자료는 게임 버전 1.0, 2026년 12월 22일 기준입니다. 모든 항목에 확인 상태와 출처를 적었습니다.</p>
            </div>
            <nav aria-label="하단 메뉴"><ul className="grid grid-cols-2 gap-x-4">
              {[["/sources/", "출처와 검증 기준"], ["/updates/", "업데이트 기록"], ["/guides/", "모든 공략"], ["/map/", "탐험 지도"], ["/dashboard/", "내 계정"], ["https://silverpalace.elementagames.com/ko-kr", "공식 홈페이지"]].map(([href, label]) => (
                <li key={href}><Link href={href!} className="inline-flex min-h-11 items-center hover:text-gold md:min-h-9">{label}</Link></li>
              ))}
            </ul></nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
