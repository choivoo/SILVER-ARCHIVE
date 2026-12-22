import type { EquipmentSet } from "@/types/schema";
import { ev } from "./sources";

const c = (ids: string[], note?: string) => ev("community", ids, note);
const nameOnly = (ids: string[]) => ev("unverified", ids, "이름만 확인했습니다. 효과는 게임 내에서 확인하세요.");
const S = (id: string, nameKo: string | null, nameEn: string, effect: string | null, condition: string | null, suits: string | null, evidence: EquipmentSet["evidence"]): EquipmentSet => ({ id, nameKo, nameEn, effect, condition, suits, evidence });

/** 16종 중 이름이 확인된 15종. */
export const equipmentSets: EquipmentSet[] = [
  S("embers-and-flame", "불씨와 불꽃", "Embers and Flame", "치명타 피해 +48%, 20초", "필살기 사용", "치명타 확률이 높은 스킬 딜러", ev("verified", ["game8-implements", "gmtreks-sets"], "치명타 확률 70% 이상일 때 기본 공격 피해 +15%라는 추가 조건은 한 자료에만 있습니다.")),
  S("born-with-a-silver-spoon", "타고난 은수저", "Born With a Silver Spoon", "필살기 충전 효율 +18%, 팀 공격력 +12% (50초)", "공격력 버프는 필살기 사용 시", "대부분의 서포터", ev("verified", ["game8-implements", "gmtreks-sets", "spt-ko"])),
  S("cogs-of-the-city", "도시의 나사", "Cogs of the City", "격파 강화 증가, 조건 달성 시 격파 관련 피해 추가 증가", "격파 강화 일정 수치 이상 (자료별 200 / 500)", "모든 제압", ev("unverified", ["game8-implements", "mobalytics-motives"], "추천은 일치하지만 수치가 크게 다릅니다(+60 / +220).")),
  S("centuries-of-wisdom", "백년의 지식", "Centuries of Wisdom", "격파 피해 +24%, 20초", "정화 스킬 피해로 9중첩", "틴슬리", c(["begchi-tinsley"])),
  S("to-serve-and-protect", "봉사와 보호", "To Serve and Protect", "공명 치명타 배율 최대 +57.6%", "후반 효과는 공명 치명타 50% 이상", "렉스", c(["game8-rex", "game8-implements"])),
  S("illusion-of-life", null, "Illusion of Life", "공명 치명타 배율 최대 +40.5%", "수치 조건 없음", "알프·벤담·렉스 대안", c(["game8-implements"])),
  S("queens-divine-right", null, "Queen's Divine Right", "스킬 피해 +15%", "기습기 사용. 치명타 확률 50% 이상이 필요하다는 자료가 있음", "탐정 대안", c(["spb-builds"])),
  S("seance-whispers", null, "Séance Whispers", "팀원 공명 치명타 배율 +20.2%, 50초", "충전 효율 125% 이상에서 기습기 사용", "공명 파티 서포터", c(["gmtreks-sets"], "같은 효과를 The Pre-Argent Light로 적은 자료도 있습니다.")),
  S("pre-argent-light", null, "The Pre-Argent Light", "다른 팀원 치명타 피해 +18%", "자신의 치명타 피해가 150%를 초과", "붉은 장미·수잔", c(["gamsgo-redrose"])),
  S("hippocratic-oath", null, "Hippocratic Oath", "팀 공격력 +7%, 팀 충전 효율 +7% (각 50초)", "회복 시 / 필살기 사용 시", "퍼소 등 회복 담당", c(["gmtreks-sets", "game8-implements"])),
  S("retainers-code", null, "Retainer's Code", "팀 충전 효율과 팀 공격력 증가 (수치 확인 중)", "기습기 사용 / 보호막 획득", "페시·그라티아", c(["gmtreks-sets", "game8-implements"])),
  S("city-grime-alliance", null, "City Grime Alliance", null, null, "그라티아 (일부 자료)", nameOnly(["spb-builds", "gmtreks-sets"])),
  S("flora-and-fate", null, "Flora and Fate", null, null, "연소 단일 파티 (일부 자료)", nameOnly(["spb-builds", "gmtreks-sets"])),
  S("elitism", null, "Elitism", null, null, "로른 대안 (일부 자료)", nameOnly(["mobalytics-motives"])),
  S("the-hunter-and-the-hunted", null, "The Hunter and the Hunted", null, null, null, nameOnly(["gmtreks-sets"])),
];
export const equipmentById = new Map(equipmentSets.map((s) => [s.id, s]));
export const setName = (s: EquipmentSet) => s.nameKo ?? s.nameEn;
