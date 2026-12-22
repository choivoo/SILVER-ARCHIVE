import type { Evidence } from "@/types/schema";
import { ev } from "./sources";

export type GuideCategory = "beginner" | "growth" | "pull" | "combat" | "explore";
export interface GuideMeta { slug: string; title: string; summary: string; category: GuideCategory; evidence: Evidence }
export const guideCategoryLabel: Record<GuideCategory, string> = { beginner: "초보자", growth: "육성·파밍", pull: "뽑기·리세마라", combat: "전투", explore: "탐험" };

const g = (slug: string, title: string, category: GuideCategory, summary: string, sources: string[], note?: string): GuideMeta => ({ slug, title, category, summary, evidence: ev("community", sources, note) });
export const guides: GuideMeta[] = [
  g("beginner", "초보자 종합 가이드", "beginner", "설치 직후부터 첫 파티 완성까지, 순서대로 따라 하는 입문서.", ["official-debut", "official-manual-2", "official-manual-1", "gametoc-reroll", "gamey-party", "namu-system"]),
  g("first-day", "첫날 할 일", "beginner", "첫날 놓치면 아까운 보상과 해금 순서.", ["official-letter-ko", "official-letter-376", "gamey-letter", "splab-vitality"]),
  g("seven-days", "7일 성장 가이드", "beginner", "하루 플레이 시간이 달라도 쓸 수 있는 첫 주 계획.", ["allthings-crisis", "prydwen-chars", "tooltip-leveling"]),
  g("thirty-days", "30일 성장 가이드", "beginner", "날짜 대신 달성 목표로 나눈 한 달 로드맵.", ["allthings-crisis", "tooltip-leveling", "game8-implements"]),
  g("no-reroll", "리세마라 없이 시작하기", "beginner", "무료 지급만으로 파티를 완성하는 길. 리세마라와 똑같이 유효한 선택입니다.", ["gametoc-reroll", "allthings-teams", "gmtreks-4star"]),
  g("account-leveling", "명성·위기 레벨 올리기", "growth", "계정 레벨이 막히는 지점과 푸는 방법.", ["allthings-crisis", "spb-progression", "game8-dailies"]),
  g("character-leveling", "캐릭터 레벨업과 돌파", "growth", "80레벨까지 드는 경험치와 온스, 그리고 멈춰도 되는 구간.", ["tooltip-leveling", "spinfo-ascension", "spb-materials"]),
  g("skill-leveling", "스킬 강화 우선순위", "growth", "역할별로 무엇을 먼저 올릴지 정하는 기준.", ["spb-builds", "icy-morgane"]),
  g("equipment-farming", "장비 파밍과 세팅", "growth", "4세트의 의미와 역할별 목표 능력치.", ["game8-implements", "gmtreks-sets", "gamey-epiphany"]),
  g("resources", "재화 관리", "growth", "아낄 것과 바로 쓸 것을 구분하는 법.", ["official-starlight", "splab-vitality", "tooltip-leveling", "game8-dailies"]),
  g("reroll", "리세마라 가이드", "pull", "소요 시간, 목표, 그만둘 시점.", ["gametoc-reroll", "jkn-reroll", "gamey-tier"]),
  g("pull-advice", "무엇을 뽑아야 할까", "pull", "캐릭터와 동기, 신데렐라와 붉은 장미 사이에서 정하는 법.", ["official-standard-repertoire", "official-debut", "spmeta-gacha", "hako-motives", "gamey-schedule"]),
  g("combat-basics", "전투 훈련: 패링·처형·교체", "combat", "노란빛에서 처형까지 이어지는 한 바퀴.", ["official-manual-2", "official-combat-edition", "official-manual-1", "gmtreks-boosters", "gamingonphone-combat"]),
  g("exploration", "탐험 가이드", "explore", "구역 구조, 금고, 미니 에니그마.", ["spmeta-districts", "spb-riverside", "gamerant-safes"]),
];
export const guideBySlug = new Map(guides.map((x) => [x.slug, x]));
