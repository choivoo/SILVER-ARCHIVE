import type { Metadata } from "next";

/** 배포 주소. Netlify는 빌드 시 URL을 주입한다. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "http://localhost:3000").replace(/\/$/, "");
export const siteName = "실버 아카이브";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title: `${title} | ${siteName}`, description, url: path, siteName, locale: "ko_KR", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "실버 아카이브" }] },
    twitter: { card: "summary_large_image" },
  };
}
export const navGroups: { label: string; href: string; items?: { href: string; label: string }[] }[] = [
  { label: "홈", href: "/" },
  { label: "캐릭터", href: "/characters/", items: [{ href: "/characters/", label: "캐릭터 도감" }, { href: "/characters/compare/", label: "캐릭터 비교" }] },
  { label: "무기·모티브", href: "/motives/", items: [{ href: "/motives/", label: "동기(모티브) 도감" }, { href: "/motives/compare/", label: "동기 비교" }, { href: "/equipment/", label: "장비 세트" }] },
  { label: "티어표", href: "/tier-list/" },
  { label: "픽업", href: "/banners/" },
  { label: "파티", href: "/teams/", items: [{ href: "/teams/", label: "추천 파티" }, { href: "/teams/builder/", label: "파티 빌더" }, { href: "/teams/recommend/", label: "보유 캐릭터로 추천" }] },
  { label: "전투", href: "/combat/", items: [{ href: "/combat/", label: "전투 시스템" }, { href: "/combat/rotations/", label: "사이클 편집기" }, { href: "/bosses/", label: "보스 공략" }] },
  { label: "육성", href: "/guides/?c=growth", items: [{ href: "/guides/account-leveling/", label: "명성·위기 레벨" }, { href: "/guides/character-leveling/", label: "캐릭터 레벨업" }, { href: "/guides/equipment-farming/", label: "장비 파밍" }, { href: "/checklist/", label: "숙제 체크리스트" }, { href: "/map/", label: "탐험 지도" }] },
  { label: "초보자", href: "/guides/", items: [{ href: "/guides/beginner/", label: "종합 가이드" }, { href: "/guides/first-day/", label: "첫날 할 일" }, { href: "/guides/reroll/", label: "리세마라" }, { href: "/guides/", label: "모든 공략" }] },
  { label: "계산기", href: "/tools/", items: [{ href: "/tools/gacha/", label: "뽑기 확률" }, { href: "/tools/simulator/", label: "뽑기 시뮬레이터" }, { href: "/tools/planner/", label: "재화 계획" }, { href: "/tools/reroll/", label: "리세마라 시간" }, { href: "/tools/damage/", label: "피해량" }, { href: "/tools/upgrade/", label: "육성 비용" }, { href: "/tools/build/", label: "빌드 공유" }] },
  { label: "업데이트", href: "/updates/" },
];
