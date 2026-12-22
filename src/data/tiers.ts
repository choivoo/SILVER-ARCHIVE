import type { TierList } from "@/types/schema";
import { ev } from "./sources";

type R = [string, TierList["entries"][number]["tier"], string];
const list = (id: string, nameKo: string, description: string, sources: string[], rows: R[]): TierList => ({
  id, nameKo, description, entries: rows.map(([characterId, tier, reason]) => ({ characterId, tier, reason, evidence: ev("community", sources) })),
});
const base = ["gamey-tier", "gmtreks-4star", "prydwen-chars"];
export const tierMeta = {
  version: "1.0", evaluatedAt: "2026-12-22",
  assumptions: ["4인 파티, 80레벨, 중간 투자 기준", "전용 동기가 없다고 가정", "출시 8일 차 자료라 후반 콘텐츠 평가는 바뀔 수 있음"],
  sourceQuality: "언론·공략 사이트의 순위와 평가 근거를 비교해 정리했습니다. 직접 측정한 피해량은 없습니다.",
  criteria: [["전투 성능", "맡은 역할을 얼마나 잘 해내는가"], ["파티 유연성", "여러 파티에 들어갈 수 있는가"], ["장비 의존도", "전용 동기 없이도 작동하는가"], ["사용 난도", "실수해도 성능이 유지되는가"], ["투자 요구", "낮은 투자로도 쓸 만한가"], ["후반 활용", "강한 보스에서도 자리를 지키는가"]] as [string, string][],
  history: [{ date: "2026-12-22", change: "1.0 첫 평가. 붉은 장미는 출시 전이라 ‘평가 보류’로 두었습니다." }],
};
export const tierLists: TierList[] = [
  list("general", "종합", "역할을 가리지 않고 계정 전체에 주는 가치를 봅니다.", base, [
    ["cinderella", "S", "조사한 순위표 대부분이 최상위 딜러로 둡니다."], ["tinsley", "S", "딜러를 가리지 않는 가장 빠른 제압으로 평가됩니다."], ["cynthia-ii", "S", "무료이면서 모든 파티에 들어갑니다."], ["gratia", "S", "보호막·충전·증폭을 한 자리에서 해결합니다. 낮게 보는 자료도 하나 있습니다."],
    ["detective", "A", "무료 딜러이고 4성만으로 파티가 완성됩니다."], ["rex", "A", "상시 딜러 중 화력이 좋습니다. 그림 의존도가 있습니다."], ["firtho", "A", "스토리로 얻는 회복 담당입니다."], ["argos", "A", "4성 서포터 최상위로 자주 꼽힙니다."], ["captain-kaboom", "A", "4성 제압 중 평가가 가장 좋습니다."], ["cordelia", "A", "무료이며 신데렐라 파티의 핵심입니다."], ["bentham", "A", "4성 딜러 중 평가가 가장 좋습니다."],
    ["lorin", "B", "공명 파티에서 빛나지만 전격 외에는 활용이 적습니다."], ["grimm", "B", "렉스 전용에 가깝습니다."], ["susan", "B", "탐정 파티에서는 A급, 그 외에는 제한적입니다."], ["feys", "B", "탐정 파티에서는 반필수로 평가됩니다."], ["morgane", "B", "공명 딜러가 있어야 가치가 납니다."], ["alf", "B", "초반용입니다. 후반 화력 평가는 낮습니다."],
    ["red-rose", "hold", "1월 4일 출시 전입니다."], ["gucia", "hold", "짝이 될 정화 딜러가 없어 판단을 미룹니다."], ["skink", "hold", "방사 메인 딜러가 없어 판단을 미룹니다."],
  ]),
  list("dps", "메인 딜러", "파티의 화력을 책임지는 캐릭터만 비교합니다.", base, [["cinderella", "S", "광역과 단일을 모두 처리하는 최상위 딜러"], ["detective", "A", "투자 대비 효율이 좋은 무료 딜러"], ["rex", "A", "전용 파티를 갖추면 강한 공명 딜러"], ["bentham", "A", "아르고스와 함께일 때 4성 최고 수준"], ["alf", "B", "초반 한 방은 강하나 후반에 밀림"]]),
  list("support", "서포터", "버프와 유틸리티를 비교합니다.", base, [["cynthia-ii", "S", "파티를 가리지 않는 범용 지원"], ["argos", "A", "응결 피해 지원, 신데렐라 파티에도 편성"], ["susan", "A", "중력 딜러 전담으로는 최상위"], ["grimm", "A", "전격 딜러 전담으로는 최상위"], ["morgane", "B", "공명 파티 한정"], ["red-rose", "hold", "출시 전"], ["gucia", "hold", "자료 부족"], ["skink", "hold", "자료 부족"]]),
  list("breaker", "제압", "그로기를 얼마나 빨리, 안정적으로 여는지 봅니다.", ["gamey-party", ...base], [["tinsley", "S", "가장 빠르다는 평가가 일치"], ["captain-kaboom", "A", "4성 1순위"], ["cordelia", "A", "속도는 느리지만 연소 강화"], ["lorin", "B", "전격 공명 파티에서 우수"]]),
  list("sustain", "힐러·생존", "파티를 살려 두는 능력과 부가 지원을 봅니다.", base, [["gratia", "S", "보호막과 충전을 함께 제공"], ["firtho", "A", "무료 회복 담당"], ["feys", "A", "중력 파티에 적합, 자질 2단계에서 상승"]]),
  list("boss", "보스전", "단일 대상과 그로기 창 활용을 봅니다. 보스별 내성은 별도로 확인하세요.", ["spinfo-bosses", ...base], [["cinderella", "S", "그로기 창에 큰 피해를 몰아넣음"], ["tinsley", "S", "그로기를 자주 여는 핵심"], ["gratia", "S", "큰 공격을 보호막으로 버팀"], ["detective", "A", "관통 사격으로 단일 화력 확보"], ["rex", "A", "전격 내성 보스 셋은 피해야 함"], ["bentham", "A", "응결 내성 보스는 하나뿐"], ["cynthia-ii", "A", "끌어모으기 가치는 줄지만 버프는 유효"]]),
  list("beginner", "초보자", "구하기 쉽고 조작이 단순한 순서입니다.", ["gmtreks-4star", "gametoc-reroll", "gamey-tier"], [["cynthia-ii", "S", "출석만으로 획득"], ["detective", "S", "시작부터 보유"], ["firtho", "S", "스토리로 얻는 회복 담당"], ["gratia", "S", "실수를 보호막으로 만회"], ["cordelia", "A", "우편으로 지급"], ["lorin", "A", "스토리로 획득"], ["cinderella", "A", "강하지만 과열 관리가 필요"], ["alf", "B", "초반 파밍용"]]),
  list("f2p", "무과금 가치", "뽑기에 쓰는 비용 대비 가치를 봅니다.", ["gmtreks-4star", "allthings-teams"], [["cynthia-ii", "S", "본체와 전용 동기 모두 무료"], ["detective", "S", "무료 5성 딜러"], ["firtho", "S", "무료 회복"], ["susan", "A", "과제로 확정 획득"], ["cordelia", "A", "무료 제압"], ["lorin", "A", "무료 제압"], ["cinderella", "A", "한 번만 뽑아도 오래 쓰는 딜러"], ["bentham", "A", "4성 저비용 딜러"]]),
  list("exploration", "탐험", "이동·탐험 편의를 비교할 항목입니다.", ["namu-system"], []),
];
