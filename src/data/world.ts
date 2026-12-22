import type { Attribute, District, Enemy, Poi } from "@/types/schema";
import { ev } from "./sources";

const E = (id: string, nameEn: string, nameKo: string | null, resistAttribute: Attribute, strategy: string[], stunGauge: string | null = null): Enemy =>
  ({ id, nameEn, nameKo, resistAttribute, stunGauge, strategy, evidence: ev("community", ["spinfo-bosses", "gmtreks-bosses"], "내성 자료가 갈리는 보스가 있어 전투 전 게임 내 정보를 확인하세요.") });
const std = "패턴별 상세 공략은 실전 검증이 필요합니다. 아래 공통 원칙을 먼저 적용하세요.";
export const enemies: Enemy[] = [
  E("vita-et-mors", "Vita et Mors", null, "alba", ["틴슬리·신시아 2세의 정화 피해가 줄어듭니다. 제압은 덜커덩 팀장이나 로른이 유리합니다.", std], "4,000 (다른 보스보다 낮게 표기됨)"),
  E("cinderella-boss", "“Cinderella”", "‘신데렐라’", "ignis", ["신데렐라·코델리아·알프를 주력으로 쓰지 마세요.", "탐정이나 렉스 파티를 준비합니다.", std]),
  E("rex-boss", "Rex the Superintendent", "감독관 렉스", "fulmen", ["렉스·로른·그림 조합을 피합니다.", "신데렐라 또는 탐정 파티를 권합니다.", std]),
  E("unruly-trio", "Academic Rebels “The Unruly Trio”", null, "fulmen", ["적이 여럿이라 신시아 2세·수잔의 끌어모으기가 유효합니다.", "전격 파티는 피하세요.", std]),
  E("manager-supervisor", "Manager & Supervisor", null, "fulmen", ["둘을 한곳에 모아 광역기를 씁니다.", "전격 파티는 피하세요.", std]),
  E("medallion-knight", "Medallion Knight", null, "alba", ["정화 제압인 틴슬리 대신 다른 제압을 고려하세요.", std]),
  E("redback-spider", "Security Captain “Redback Spider”", null, "radiatio", ["덜커덩 팀장의 피해가 줄어듭니다. 코델리아나 틴슬리로 바꾸세요.", std]),
  E("quarterback", "Street Tyrant “Quarterback”", null, "ignis", ["신데렐라 파티에 불리합니다. 탐정 파티를 권합니다.", std]),
  E("bloodweeper-vulture", "Banshee “Bloodweeper Vulture”", null, "glacies", ["벤담 파티를 피하세요. 그라티아의 보호막은 그대로 쓸 수 있습니다.", std]),
  E("soulless-lord", "Soulless Lord", null, "alba", ["정화 피해가 줄어듭니다. 연소·중력·전격 딜러가 무난합니다.", std]),
];
export const enemyById = new Map(enemies.map((e) => [e.id, e]));
export const resistanceRule = { base: 10, resisted: 40, evidence: ev("community", ["spinfo-bosses", "gmtreks-bosses"], "약점 속성은 없고 보스마다 내성 40% 속성이 하나 있다는 설명이 일치합니다.") };

const D = (id: string, nameKo: string, nameEn: string, street: District["street"], x: number, y: number, w: number, h: number, note: string | null = null): District =>
  ({ id, nameKo, nameEn, street, schematic: { x, y, w, h }, note, evidence: ev("community", ["spmeta-districts"], "한국어 지명은 음역·의역이며 공식 표기를 확인하지 못했습니다.") });
/** 개념도: 거리 소속만 근거가 있다. 배치·크기는 읽기 쉽게 정한 것이다. */
export const districts: District[] = [
  D("bridgehead", "브리지헤드", "Bridgehead", "morgue", 40, 330, 190, 130, "지도 서쪽 끝에 있다고 소개됩니다. 하수도 출입구가 있습니다."),
  D("riverside", "리버사이드", "Riverside", "morgue", 40, 60, 190, 120, "미니 에니그마 12개가 있다고 소개됩니다."),
  D("felix", "펠릭스", "Felix", "morgue", 40, 195, 190, 120),
  D("meadow", "메도", "Meadow", "morgue", 40, 475, 190, 125, "하수도 출입구가 있습니다."),
  D("boutique", "부티크", "Boutique", "four-crowns", 270, 60, 180, 120),
  D("first-crown", "퍼스트 크라운", "First Crown", "four-crowns", 270, 195, 180, 120),
  D("central-toroid", "센트럴 토로이드", "Central Toroid", "four-crowns", 270, 330, 180, 130),
  D("finance", "금융 지구", "Finance Quarter", "four-crowns", 465, 195, 180, 120, "하수도 출입구가 있습니다."),
  D("umi-branch", "UMI 지부 지구", "UMI Branch Quarter", "four-crowns", 465, 330, 180, 130),
  D("sentinel", "센티널", "Sentinel", "four-crowns", 465, 475, 180, 125, "남동쪽에 있다고 소개됩니다."),
  D("north-church", "북교회 지구", "North Church Quarter", "dayfair", 685, 60, 190, 180),
  D("south-church", "남교회 지구", "South Church Quarter", "dayfair", 685, 255, 190, 180),
  D("sewers", "지하 하수도", "Underground Sewers", "underground", 270, 640, 375, 90, "센트럴 토로이드·남교회·북교회·메도 네 구역으로 나뉩니다."),
];
export const streetLabel: Record<District["street"], string> = { morgue: "모르그가", "four-crowns": "포 크라운가", dayfair: "데이페어 웨이", underground: "지하" };

const safeHow = "금고 앞에서 상호작용한 뒤 번호를 입력합니다. 단서는 주변 벽과 소품에 있습니다.";
const safe = (districtId: string, code: string, both: boolean, howTo = safeHow): Poi => ({
  id: `${districtId}-safe-${code}`, districtId, category: "safe", title: `도전자의 금고 (${code})`, howTo, code,
  evidence: both ? ev("verified", ["game8-safes", "gamerant-safes"]) : ev("community", ["game8-safes"], "단일 자료입니다. 열리지 않으면 현장 단서를 확인하세요."),
});
const puzzles = (type: string, slug: string, n: number, howTo: string): Poi[] => Array.from({ length: n }, (_, i) => ({
  id: `riverside-${slug}-${i + 1}`, districtId: "riverside", category: "puzzle" as const, title: `${type} ${i + 1}/${n}`, howTo, code: null,
  evidence: ev("community", ["spb-riverside"], "개수만 확인했습니다. 정확한 위치는 게임 내 탐험 지도를 이용하세요."),
}));
export const pois: Poi[] = [
  safe("riverside", "0421", true, "리버사이드의 큰 건물 아래, 막다른 터널에 있습니다. 가는 길 벽에 번호가 적혀 있습니다."),
  safe("boutique", "0004", true, "한여름 밤의 무도회장 근처 건물. 꽃병 퍼즐이 단서입니다."), safe("boutique", "3652", true, "한여름 밤의 무도회장 근처 건물. 거울에 비친 나무문이 단서입니다."),
  safe("bridgehead", "1235", true), safe("bridgehead", "1025", true), safe("bridgehead", "2468", true),
  { id: "bridgehead-boss-safe", districtId: "bridgehead", category: "safe", title: "보스전 금고 (9527)", howTo: "보스 전투와 연결된 금고입니다. 탐험 진행률에는 포함되지 않는다고 소개됩니다.", code: "9527", evidence: ev("community", ["gamerant-safes"]) },
  safe("first-crown", "2468", true, "Victim's Decree 주변 주택 안에 있습니다."), safe("first-crown", "0009", true, "Victim's Decree 주변 주택 안에 있습니다."),
  safe("meadow", "4869", false), safe("meadow", "2026", false), safe("felix", "3842", false), safe("sentinel", "8432", false), safe("sentinel", "2193", false),
  safe("finance", "0315", false), safe("umi-branch", "1120", false), safe("central-toroid", "1004", false), safe("central-toroid", "1476", false), safe("central-toroid", "5280", false), safe("central-toroid", "1030", false),
  { id: "north-church-safe-1748", districtId: "north-church", category: "safe", title: "도전자의 금고 (1748)", howTo: safeHow, code: "1748", evidence: ev("unverified", ["gamerant-safes"], "요약문에서만 확인했습니다. 나머지 금고는 자료가 부족합니다.") },
  ...puzzles("벽면 미로", "maze", 3, "벽에 그려진 미로의 길을 이어 출구까지 연결합니다."),
  ...puzzles("조명 재조정", "light", 3, "조명 방향을 맞춰 목표를 비춥니다."),
  ...puzzles("전력망 차단", "grid", 3, "전력망을 순서대로 끊습니다."),
  ...puzzles("거리 풍경 재현", "street", 2, "제시된 장면과 같은 구도를 찾습니다."),
];
export const poiCategoryLabel: Record<Poi["category"], string> = { safe: "금고", puzzle: "퍼즐", chest: "보물상자", collectible: "수집품", boss: "보스", npc: "NPC", quest: "퀘스트" };
export const missingCategories: { category: Poi["category"]; note: string }[] = [
  { category: "chest", note: "자료마다 총수가 194개에서 483개까지 갈립니다." }, { category: "collectible", note: "구역별 목록을 교차 확인하지 못했습니다." },
  { category: "boss", note: "보스 정보는 보스 공략에서 볼 수 있고, 위치는 확인 중입니다." }, { category: "npc", note: "검증된 위치 자료가 없습니다." }, { category: "quest", note: "검증된 위치 자료가 없습니다." },
];
