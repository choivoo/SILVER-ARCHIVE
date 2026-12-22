import { characters } from "@/data/characters";
import { equipmentSets, setName } from "@/data/equipment";
import { guides } from "@/data/guides";
import { motiveName, motives } from "@/data/motives";
import { teams } from "@/data/teams";
import { attributeLabel, glossary, playstyleLabel, roleLabel } from "@/data/terms";
import { enemies } from "@/data/world";

export type SearchKind = "캐릭터" | "동기" | "공략" | "파티" | "보스" | "장비" | "용어" | "도구";
export interface SearchItem { kind: SearchKind; title: string; sub: string; href: string; keys: string }

const tools: [string, string, string][] = [
  ["뽑기 계산기", "/tools/gacha/", "가챠 확률 천장 픽업"], ["뽑기 시뮬레이터", "/tools/simulator/", "가챠 모의"], ["재화 계획", "/tools/planner/", "리액터 결정 탄환"], ["리세마라 계산기", "/tools/reroll/", "리세 시간"],
  ["피해량 계산기", "/tools/damage/", "DPS DPR 데미지 딜"], ["육성 계산기", "/tools/upgrade/", "레벨 경험치 온스 돌파"], ["빌드 공유", "/tools/build/", "세팅"], ["숙제 체크리스트", "/checklist/", "일일 주간"], ["파티 빌더", "/teams/builder/", "편성 조합"],
  ["파티 추천", "/teams/recommend/", "자동 편성"], ["사이클 편집기", "/combat/rotations/", "로테이션 타임라인"], ["탐험 지도", "/map/", "월드맵 금고 퍼즐"], ["티어표", "/tier-list/", "순위 등급"], ["픽업 일정", "/banners/", "배너 가챠"], ["내 계정", "/dashboard/", "보유 북마크 목표"],
];

export const searchIndex: SearchItem[] = [
  ...characters.map((c): SearchItem => ({ kind: "캐릭터", title: c.nameKo, sub: `${c.rarity}성 · ${attributeLabel[c.attribute].ko} · ${playstyleLabel[c.playstyle]} ${roleLabel[c.role]}`, href: `/characters/${c.id}/`, keys: [c.nameEn, c.nameJa, ...c.aliases, attributeLabel[c.attribute].en].join(" ") })),
  ...motives.map((m): SearchItem => ({ kind: "동기", title: motiveName(m), sub: `${m.rarity ?? "?"}성 동기${m.nameKo && m.nameEn ? ` · ${m.nameEn}` : ""}`, href: `/motives/${m.id}/`, keys: `${m.nameEn ?? ""} 모티브 무기` })),
  ...guides.map((g): SearchItem => ({ kind: "공략", title: g.title, sub: g.summary, href: `/guides/${g.slug}/`, keys: "가이드" })),
  ...teams.map((t): SearchItem => ({ kind: "파티", title: t.nameKo, sub: t.members.map((id) => characters.find((c) => c.id === id)!.nameKo).join(", "), href: `/teams/${t.id}/`, keys: "조합 편성" })),
  ...enemies.map((e): SearchItem => ({ kind: "보스", title: e.nameKo ?? e.nameEn, sub: `보스${e.resistAttribute ? ` · ${attributeLabel[e.resistAttribute].ko} 내성` : ""}`, href: `/bosses/${e.id}/`, keys: e.nameEn })),
  ...equipmentSets.map((s): SearchItem => ({ kind: "장비", title: setName(s), sub: s.effect ?? "효과 확인 중", href: `/equipment/#${s.id}`, keys: `${s.nameEn} 세트` })),
  ...glossary.map((g): SearchItem => ({ kind: "용어", title: g.ko, sub: g.desc, href: "/combat/#glossary", keys: g.en })),
  ...tools.map(([title, href, keys]): SearchItem => ({ kind: "도구", title, sub: "도구", href, keys })),
];

const norm = (s: string) => s.toLowerCase().normalize("NFC").replace(/[\s·「」‘’“”"'()]/g, "");
const prepared = searchIndex.map((item) => ({ item, title: norm(item.title), all: norm(`${item.title} ${item.sub} ${item.keys} ${item.kind}`) }));

export function search(query: string, limit = 30): SearchItem[] {
  const words = query.split(/\s+/).map(norm).filter(Boolean);
  if (words.length === 0) return [];
  const whole = norm(query);
  return prepared
    .filter((p) => words.every((w) => p.all.includes(w)))
    .map((p) => ({ item: p.item, score: (p.title === whole ? 4 : 0) + (p.title.startsWith(whole) ? 2 : 0) + (p.title.includes(whole) ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}
