import type { Action, Attribute, Identity, Playstyle, Role, Status } from "@/types/schema";

/** 한국어 공식·통용 표기 사전. 새 용어는 여기에만 추가한다. */
export const attributeLabel: Record<Attribute, { ko: string; en: string; resonance: string; effect: string; color: string }> = {
  ignis: { ko: "연소", en: "Ignis", resonance: "극한의 열", effect: "폭발을 1회 일으켜 대상과 주변 적에게 연소 피해", color: "#F08A6B" },
  glacies: { ko: "응결", en: "Glacies", resonance: "영도", effect: "대상을 영도 상태로 만들고 응결 피해 5회", color: "#8CC8EE" },
  fulmen: { ko: "전격", en: "Fulmen", resonance: "초전도", effect: "대상을 과부하 상태로 만들어 피격 시마다 전격 피해 추가 (최대 5회)", color: "#C3A2F5" },
  gravitas: { ko: "중력", en: "Gravitas", resonance: "암성", effect: "발밑에 중력장을 만들어 범위 피해 후 1초 간격 지속 피해", color: "#9DA8F2" },
  radiatio: { ko: "방사", en: "Radiatio", resonance: "붕괴", effect: "발밑에 붕괴 구역을 만들어 1초 간격 지속 피해", color: "#A5D977" },
  alba: { ko: "정화", en: "Alba", resonance: "정화", effect: "대상 중심으로 1초 간격 범위 피해 2회", color: "#F0E2B4" },
  ferrugo: { ko: "부식", en: "Ferrugo", resonance: "분해", effect: "지속 피해 최대 3회 후 강한 피해 1회", color: "#D99A6C" },
};
export const identityLabel: Record<Identity, string> = {
  hero: "히어로", outlaw: "아웃로", guardian: "가디언", saviour: "세이비어", witness: "윗니스", victim: "빅팀",
};
export const roleLabel: Record<Role, string> = { dps: "메인 딜러", breaker: "제압", support: "서포터", sustain: "힐러·생존" };
export const playstyleLabel: Record<Playstyle, string> = { skill: "스킬", resonance: "공명", universal: "범용" };
export const actionLabel: Record<Action, string> = {
  basic: "기본 공격", charged: "차지 공격", skill: "스킬", ultimate: "필살기", assault: "기습기(교체)",
  parry: "패링", execution: "처형", switch: "캐릭터 교체", wait: "대기·회피",
};
export const statusLabel: Record<Status, { ko: string; help: string }> = {
  official: { ko: "공식", help: "퍼블리셔 공지·공식 채널에 실린 내용" },
  verified: { ko: "교차 확인", help: "서로 독립된 자료 둘 이상이 일치" },
  community: { ko: "커뮤니티", help: "공략 사이트·이용자 분석. 게임 내 대조 권장" },
  estimated: { ko: "추정", help: "공개된 값에서 계산하거나 추론한 내용" },
  unverified: { ko: "미검증", help: "단일 자료이거나 자료끼리 충돌" },
};
export const glossary: { ko: string; en: string; desc: string }[] = [
  { ko: "동기", en: "Motive", desc: "무기에 해당하는 장비 카드. 클래스(신분)가 맞아야 고유 효과가 켜진다. 흔히 '모티브'라고도 부른다." },
  { ko: "개막", en: "Revelation", desc: "뽑기 1회를 뜻하는 게임 내 용어." },
  { ko: "공연 / 독백", en: "Repertoire / Monologue", desc: "각각 캐릭터 뽑기와 동기 뽑기." },
  { ko: "자질", en: "Psyche", desc: "같은 캐릭터를 다시 얻어 여는 돌파 효과. 2~7번째 획득 때 1개씩, 최대 6개. 천성이라고 옮긴 자료도 있다." },
  { ko: "깨달음", en: "Epiphany", desc: "장비 세트와 별도로 장착하는 강화 카드." },
  { ko: "촉매제", en: "Catalyst", desc: "파티 단위로 사용하는 리액터 장착물." },
  { ko: "장비", en: "Implement", desc: "머리·목·보조무기·장신구 4부위. 같은 세트 4개를 모아야 효과가 나온다." },
  { ko: "기습기", en: "Tactical Assault", desc: "리액터 에너지가 가득 찼을 때 캐릭터를 교체하면 발동하는 공격." },
  { ko: "그로기", en: "Stun", desc: "적의 그로기 게이지를 다 채우면 무력화되어 처형이 가능한 상태. 그동안 계속 공격하면 지속 시간이 늘어난다." },
  { ko: "취약도", en: "Vulnerability", desc: "적 HP 옆의 %. 최대 150%까지 오르며 처형 피해에 영향을 준다." },
  { ko: "공명", en: "Resonance", desc: "같은 속성 공격으로 게이지를 채우면 터지는 속성별 추가 효과." },
  { ko: "동시 전투", en: "Synchronised Combat", desc: "차지 공격 도중 교체하면 이전 캐릭터가 전장에 남아 공격을 이어 가는 기능." },
  { ko: "리액터 결정", en: "Reactor Crystal", desc: "뽑기 1회에 160개가 드는 기본 재화. 반응 결정이라고 옮긴 자료도 있다." },
  { ko: "사고 파편 / 사고 모래알", en: "—", desc: "뽑을 때마다 함께 받는 교환 재화. 5성·4성은 파편, 3성 동기는 모래알 15개를 준다." },
  { ko: "개막 출사표", en: "Opening Act Curation", desc: "상설 공연 누적 200회에 상설 5성 캐릭터 1명을 고르는 1회 한정 선택권." },
  { ko: "안정제", en: "Stabiliser", desc: "우편으로 10개를 주는 보급품. 쓰임새는 게임 내 설명을 확인하세요." },
  { ko: "판별 탄환", en: "Judgement Shot", desc: "기간 한정 공연용 뽑기권." },
  { ko: "추리 탄환", en: "Deduction Shot", desc: "기간 한정 독백용 뽑기권." },
  { ko: "재연의 탄환", en: "Simulation Shot", desc: "상설 뽑기용 뽑기권." },
  { ko: "온스", en: "Ounce", desc: "육성에 쓰는 기본 화폐." },
  { ko: "활력", en: "Vitality", desc: "재료 콘텐츠에 쓰는 행동력. 최대 240, 6분에 1 회복." },
  { ko: "명성 / 위기 레벨", en: "Reputation / Crisis Level", desc: "명성은 계정 레벨(평판이라고도 옮김), 위기 레벨은 그에 따라 여는 월드 단계." },
  { ko: "증폭 계수·공명 치명타", en: "Resonance CRIT", desc: "공명 피해에 따로 적용되는 치명타 계열 능력치. 번역 표기가 자료마다 다르다." },
];
