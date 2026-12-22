import { ev } from "./sources";
export const checklistEvidence = ev("community", ["game8-dailies", "splab-vitality", "froggy-dailies", "allthings-time"], "항목 이름은 한국어 클라이언트 표기와 다를 수 있습니다.");
export const checklistItems: { id: string; cycle: "daily" | "weekly"; text: string; tip: string }[] = [
  { id: "d-mail", cycle: "daily", text: "접속 보상과 우편 받기", tip: "출시 기념 보상은 우편으로 옵니다." },
  { id: "d-vitality", cycle: "daily", text: "활력 쓰기", tip: "상한 240, 6분마다 1 회복. 하루면 가득 찹니다." },
  { id: "d-warrant", cycle: "daily", text: "진실 탐구자의 영장: 일일 임무", tip: "배틀패스 경험치를 줍니다." },
  { id: "d-roaming", cycle: "daily", text: "도시 산책(City Roaming)", tip: "짧은 거리 의뢰입니다." },
  { id: "d-boss", cycle: "daily", text: "사건 재검토(Case Review) 1회", tip: "하루 한 번 보상을 받습니다." },
  { id: "d-gift", cycle: "daily", text: "동료에게 선물하기", tip: "하루 12개, 한 명에게 최대 3개." },
  { id: "w-hotel", cycle: "weekly", text: "힐베르트의 호텔 보상", tip: "주간 초기화 전에 받으세요." },
  { id: "w-warrant", cycle: "weekly", text: "진실 탐구자의 영장: 주간 임무", tip: "월요일 04:00에 초기화됩니다." },
];
