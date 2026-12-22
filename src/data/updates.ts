import type { Update } from "@/types/schema";
import { ev } from "./sources";

export const updates: Update[] = [
  { id: "site-1-0", date: "2026-12-22", version: "1.0", kind: "site", title: "실버 아카이브 1.0 공개", items: ["캐릭터 20명, 동기 30종, 장비 세트 15종 등록", "뽑기 계산기에 12월 19일 공지의 확률 상승 구간 반영", "개념도 기반 탐험 지도와 금고 번호 21개 등록"], evidence: ev("community", ["kazena-roster", "game8-safes"]) },
  { id: "letter-1219", date: "2026-12-19", version: "1.0", kind: "game", title: "실버 스튜디오의 편지: 확률 공개와 보상", items: ["66회째부터 5성 확률이 오른다는 점을 공개. 출시 때부터 적용된 규칙이라고 설명", "한정 캐릭터 99회째 30%, 한정 동기 79회째 14.4%, 상설 79회째 35.8%", "5성 캐릭터와 5성 동기 선택권 지급", "확정 횟수 표시 오류 보상으로 탄환 30개 지급"], evidence: ev("verified", ["official-letter-376", "ruliweb-letter", "gamey-letter", "spmeta-gacha"]) },
  { id: "launch", date: "2026-12-14", version: "1.0", kind: "game", title: "1.0 「Burned to Cinders」 글로벌 출시", items: ["PC·PS5·iOS·안드로이드 동시 출시", "신데렐라 한정 공연 「개미의 복수」 시작", "출시 코드 SILVERPALACE1214 배포 (12월 21일 종료)"], evidence: ev("verified", ["gamey-tier", "gamey-schedule", "gamingonphone-rewards"]) },
];

/** 버전 비교: 두 버전 모두 근거가 있는 항목만 싣는다. */
export const versionComparisons = [
  { from: "CBT2", to: "1.0", rows: [
    { item: "뽑기 1회 비용", before: "반응 결정 360", after: "반응 결정 160", evidence: ev("community", ["spb-gacha"], "12월 5일 출시 방송에서 발표된 것으로 소개됩니다.") },
    { item: "한정 캐릭터 기본 확률", before: "5성 0.8%", after: "픽업 5성 0.4% (종합 1.4%)", evidence: ev("verified", ["spb-gacha", "spmeta-gacha"], "베타는 5성 전체, 1.0은 픽업 5성 기준입니다.") },
  ] },
  { from: "1.0 (12월 14일)", to: "1.0 (12월 19일 이후)", rows: [
    { item: "다음 확정까지 남은 횟수 표시", before: "90 / 70으로 잘못 표시될 수 있음", after: "100 / 80으로 수정", evidence: ev("verified", ["spmeta-gacha", "gamey-letter"]) },
    { item: "확률 상승 구간", before: "비공개", after: "66회째부터 상승한다고 공개", evidence: ev("verified", ["official-letter-376", "ruliweb-letter"]) },
  ] },
];
