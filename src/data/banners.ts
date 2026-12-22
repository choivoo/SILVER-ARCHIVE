import type { Banner } from "@/types/schema";
import { ev } from "./sources";

export const banners: Banner[] = [
  {
    id: "ants-revenge", nameKo: "개미의 복수", type: "limited-character", featured: ["cinderella"], featuredMotives: [], rateUp4: ["bentham", "argos", "firtho"],
    startLocal: "2026-12-14T11:00:00", endLocal: "2027-01-04T11:59:59", certainty: "announced", officialUrl: "https://silverpalace.elementagames.com/ko-kr/newsDetail?id=172",
    note: "서버 오픈과 함께 시작했습니다. 지역별 정확한 종료 시각은 게임 내 표시가 기준입니다.", evidence: ev("official", ["official-ant-revenge-rules", "official-ant-revenge"]),
  },
  {
    id: "her-heart-a-furnace", nameKo: "그녀의 마음, 용광로", type: "limited-motive", featured: [], featuredMotives: ["burning-stone", "office", "false-sincerity", "heart-rate"], rateUp4: [],
    startLocal: "2026-12-14T11:00:00", endLocal: "2027-01-04T11:59:59", certainty: "announced", officialUrl: "https://silverpalace.elementagames.com/ko-kr/newsDetail?id=174",
    note: "한정 5성 동기는 종료 후에도 상설 독백에 추가되지 않습니다.", evidence: ev("official", ["official-furnace-rules", "official-furnace"]),
  },
  {
    id: "rose-on-crimson-icon", nameKo: "핏빛 성상에 피어난 장미", type: "limited-character", featured: ["red-rose"], featuredMotives: [], rateUp4: [],
    startLocal: "2027-01-04T12:00:00", endLocal: null, certainty: "announced", officialUrl: null,
    note: "1월 25일까지로 알려졌습니다. 4성 확률 UP 대상과 정확한 종료 시각은 확인 중입니다. 시작 시각은 직전 공연 종료 직후로 적었습니다.", evidence: ev("verified", ["gamey-schedule", "icy-banners", "spmeta-calendar"]),
  },
  {
    id: "bloodbath-monologue", nameKo: "붉은 장미 한정 독백 (명칭 확인 중)", type: "limited-motive", featured: [], featuredMotives: ["bloodbath"], rateUp4: [],
    startLocal: "2027-01-04T12:00:00", endLocal: null, certainty: "unconfirmed", officialUrl: null, note: "캐릭터 공연과 같은 기간으로 보도됐습니다. 공식 공지는 확인하지 못했습니다.", evidence: ev("community", ["icy-banners"]),
  },
  {
    id: "twilight-morning-star", nameKo: "황혼의 샛별", type: "limited-character", featured: [], featuredMotives: [], rateUp4: [],
    startLocal: "2027-01-25T12:00:00", endLocal: null, certainty: "announced", officialUrl: null, note: "분젠 등장 예정. 시작 날짜는 1월 25일로 일치하지만 시각과 종료일은 확인되지 않았습니다.", evidence: ev("verified", ["gamey-schedule", "spmeta-calendar"]),
  },
  {
    id: "standard-repertoire", nameKo: "막이 내린 뒤 (상설 공연)", type: "standard-character", featured: ["rex", "gratia", "morgane", "tinsley", "cynthia-ii"], featuredMotives: [], rateUp4: [],
    startLocal: null, endLocal: null, certainty: "announced", officialUrl: "https://silverpalace.elementagames.com/ko-kr/newsDetail?id=176", note: "80회 안에 5성 확정. 누적 200회를 채우면 「개막 출사표」로 상설 5성 1명을 고릅니다. 한 번만 쓸 수 있고 기간 제한은 없습니다.", evidence: ev("official", ["official-standard-repertoire", "official-letter-376"]),
  },
  {
    id: "standard-monologue", nameKo: "숨겨진 책장 (상설 독백)", type: "standard-motive", featured: [], featuredMotives: ["daydream", "chivalry", "ordinance", "unrecognised-gear", "love-and-death"], rateUp4: [],
    startLocal: null, endLocal: null, certainty: "announced", officialUrl: "https://silverpalace.elementagames.com/ko-kr/newsDetail?id=178", note: "5성 동기 기본 0.8%, 종합 1.8%. 80회 안에 확정.", evidence: ev("official", ["official-standard-monologue"]),
  },
  {
    id: "beginner", nameKo: "새로운 막의 시작 (초보자 데뷔 공연)", type: "beginner", featured: ["rex", "gratia", "morgane", "tinsley", "cynthia-ii"], featuredMotives: [], rateUp4: [],
    startLocal: null, endLocal: null, certainty: "announced", officialUrl: "https://silverpalace.elementagames.com/ko-kr/newsDetail?id=180", note: "10회씩만 뽑을 수 있고 탄환이 20% 할인됩니다. 50회를 모두 뽑는 데 재연의 탄환 40개가 듭니다. 그 안에 상설 5성 1명이 확정되고, 50회를 채우면 닫힙니다.", evidence: ev("official", ["official-debut"]),
  },
];

/** 서버 시간대. 공지는 '서버 시간'으로만 표기되어 지역별 환산이 필요하다. */
export const serverRegions = [
  { id: "asia", label: "아시아 · HK/MO/TW (UTC+8)", offsetMinutes: 480 },
  { id: "america", label: "아메리카 (UTC-5)", offsetMinutes: -300 },
  { id: "europe", label: "유럽 (UTC+1)", offsetMinutes: 60 },
] as const;
export type RegionId = (typeof serverRegions)[number]["id"];
export const regionEvidence = ev("community", ["allthings-time", "spwiki-time"], "한국 일정 사이트는 신데렐라 종료를 KST 11:59로 적어, UTC+8 기준 계산(KST 12:59)과 1시간 차이가 납니다. 안전하게 KST 오전 중에 뽑기를 마치세요.");

export const resets = {
  dailyHour: 4, weeklyDay: 1,
  vitality: { cap: 240, minutesPerPoint: 6 }, freeTime: { cap: 300, minutesPerPoint: 24 },
  evidence: ev("verified", ["allthings-time", "splab-vitality", "spwiki-time", "froggy-dailies"]),
};

export const codes = [
  { code: "SILVERPALACE1214", reward: "리액터 결정 1,600 · 온스 30,000 외", expires: "2026-12-21", evidence: ev("verified", ["gamingonphone-rewards", "spmeta-codes"]) },
  ...["SP1214", "SP777", "SP888", "SILVERGIFT", "JPOOH"].map((code) => ({ code, reward: "보상 내용 확인 중", expires: null, evidence: ev("community", ["spmeta-codes"], "종료일이 발표되지 않아 예고 없이 만료될 수 있습니다.") })),
];

export const freeRewards = [
  { title: "신시아 2세 · 한낮의 꿈 수수께끼", how: "누적 출석 (3일 차 캐릭터, 14일 차 동기로 소개됨)", evidence: ev("verified", ["prydwen-chars", "gamey-tier", "gametoc-reroll"]) },
  { title: "5성 캐릭터·동기 선택권", how: "제1막 제2절 「사건 파일」을 완료하고 개막을 해금하면 우편으로 지급. 받은 날부터 180일간 유효", evidence: ev("official", ["official-letter-ko"]) },
  { title: "판별·추리·재연의 탄환 각 10개", how: "개막 횟수 표시 오류 보상. 2027-01-25 06:59 KST까지 지급되고 우편은 30일간 유효", evidence: ev("official", ["official-letter-ko"]) },
  { title: "판별 탄환 20개 · 추리 탄환 10개", how: "환영 선물 우편 세 통. 2027-01-25 06:59 KST 전에 캐릭터를 만들고 우편함을 열면 늦게 시작해도 모두 받음. 우편은 30일간 유효", evidence: ev("official", ["official-welcome"]) },
  { title: "안정제 10개", how: "2027-01-25 06:59 KST 전에 캐릭터를 만들고 우편함을 열면 지급. 우편은 30일간 유효", evidence: ev("official", ["official-stabiliser"]) },
  { title: "코델리아 · 재연의 탄환 20개 · 온스 80,000 외", how: "글로벌 사전예약 달성 보상 우편", evidence: ev("official", ["official-faq"]) },
  { title: "사전예약 웹 이벤트 보상", how: "참여한 사람만 해당. 이벤트 페이지의 ‘아이템 가방’에서 2026-12-29 11:00 KST까지 직접 수령", evidence: ev("official", ["official-faq"]) },
  { title: "로른 · 퍼소", how: "메인 스토리 진행", evidence: ev("community", ["gmtreks-4star"]) },
  { title: "알프", how: "첫 뽑기 진행", evidence: ev("community", ["gmtreks-4star"]) },
  { title: "수잔", how: "장기 과제 ‘가설 5’ 완료", evidence: ev("community", ["namu-characters"]) },
];
