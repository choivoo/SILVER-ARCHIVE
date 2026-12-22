import type { Identity, Motive } from "@/types/schema";
import { characters } from "./characters";
import { ev } from "./sources";

type Seed = Partial<Motive> & Pick<Motive, "id" | "nameKo" | "nameEn" | "rarity" | "evidence">;
const m = (s: Seed): Motive => ({
  identity: null, signatureOf: null, baseStats: null, effects: [], acquisition: null, category: "unknown",
  availability: "available", releaseVersion: "1.0", guide: null, ...s,
  recommendedFor: characters.filter((c) => [...c.motives.best, ...c.motives.budget].some((r) => r.id === s.id)).map((c) => c.id),
});
const four = (id: string, nameKo: string | null, nameEn: string | null, identity: Identity | null, sources: string[], extra: Partial<Motive> = {}) =>
  m({ id, nameKo, nameEn, rarity: 4, identity, evidence: ev("community", sources), ...extra });

const std = "상설 독백 · 5성 동기 선택권";
const std4 = "모든 독백의 4성 목록 (상설 독백 포함)";
const three = "모든 공연·독백의 3성 목록";
const listNote = "이름·등급·획득처는 공식 목록, 클래스와 효과는 커뮤니티 자료입니다.";
const onlyName = "이름·등급·획득처만 공식 목록으로 확인했습니다. 클래스와 효과는 확인 중입니다.";
const dbNote = "비공식 데이터베이스 수치입니다. 게임 내 문구와 대조하세요.";

export const motives: Motive[] = [
  m({
    id: "burning-stone", nameKo: "돌 속의 흐르는 불 수수께끼", nameEn: "The Burning Stone Mystery", rarity: 5, identity: "outlaw", signatureOf: "cinderella",
    category: "limited", acquisition: "기간 한정 독백 「그녀의 마음, 용광로」 (2027-01-04까지, 상설 미추가)",
    effects: [
      { label: "치명타 확률", value: "+30%", rank: null, evidence: ev("community", ["spinfo-motives", "game8-motives"], dbNote) },
      { label: "기본 공격 시 치명타 피해", value: "중첩당 +18%, 최대 10중첩(+180%)", rank: null, evidence: ev("community", ["spinfo-motives"], dbNote) },
    ],
    guide: { synergy: "신데렐라는 기본 공격으로 자원을 쌓습니다. 그 과정에서 치명타 피해 중첩도 저절로 쌓입니다.", efficiency: "한 분석은 4성 대비 약 15% 우위로 봅니다. 새 캐릭터가 여는 파티 폭에 비하면 우선순위가 낮습니다.", pullAdvice: "신데렐라와 생존 담당을 이미 확보했을 때 권합니다.", assumptions: "신데렐라를 장기 주력으로 쓴다는 가정입니다. 우위 수치는 한 이용자의 실전 비교입니다." },
    evidence: ev("official", ["official-furnace"], "이름·기간·픽업 대상은 공식, 효과 수치는 커뮤니티 자료입니다."),
  }),
  m({
    id: "bloodbath", nameKo: null, nameEn: "The Bloodbath Mystery", rarity: 5, identity: "saviour", signatureOf: "red-rose", category: "limited", availability: "upcoming",
    acquisition: "붉은 장미 픽업과 같은 기간의 한정 독백 (2027-01-04 예정)",
    effects: [],
    guide: { synergy: "붉은 장미의 버프가 공격력에 비례하므로 공격력 증가가 팀 지원으로 이어집니다.", efficiency: "출시 전이라 비교 자료가 없습니다.", pullAdvice: "공개 후 실제 수치를 확인하고 결정하세요.", assumptions: "출시 전 데이터가 그대로 적용된다는 가정입니다." },
    evidence: ev("community", ["icy-banners", "spinfo-motives"]),
  }),
  m({
    id: "ordinance", nameKo: "질서와 형벌의 수수께끼", nameEn: "The Ordinance Mystery", rarity: 5, identity: "hero", signatureOf: "rex", category: "standard", acquisition: std,
    effects: [
      { label: "공명 치명타", value: "+24%", rank: null, evidence: ev("verified", ["spinfo-motives", "allthings-motives"]) },
      { label: "기습기 후 공명 치명타 배율", value: "+24%, 18초", rank: null, evidence: ev("community", ["spinfo-motives"], dbNote) },
    ],
    guide: { synergy: "렉스는 공명 치명타 50%가 목표입니다. 이 동기 하나로 절반 가까이를 채웁니다.", efficiency: "4성 대비 약 10% 우위라는 분석이 있습니다.", pullAdvice: "렉스를 메인 딜러로 확정했을 때 선택권으로 고르세요.", assumptions: "렉스 또는 알프를 메인으로 쓴다는 가정입니다." },
    evidence: ev("official", ["official-standard-monologue", "begchi-standard"], "이름·등급은 공식 목록, 효과는 커뮤니티 자료입니다."),
  }),
  m({
    id: "doppelganger", nameKo: null, nameEn: "The Doppelganger Mystery", rarity: 5, identity: "hero", signatureOf: "detective",
    effects: [{ label: "효과 수치", value: "자료 충돌 (치명타 확률 +25% / 공격력 +16%)", rank: null, evidence: ev("unverified", ["spinfo-motives", "allthings-motives"], "두 자료가 서로 다른 수치를 적었습니다.") }],
    guide: { synergy: "기습기와 스킬을 자주 쓰는 탐정의 흐름과 맞는다고 소개됩니다.", efficiency: "4성 대비 약 8% 우위라는 분석이 있어 급하지 않습니다.", pullAdvice: "획득 경로가 확인될 때까지 4성으로 운용하세요.", assumptions: "상설 독백의 공식 5성 목록에는 없습니다. 입수 방법을 확인하지 못했습니다." },
    evidence: ev("community", ["spinfo-motives", "hako-motives"]),
  }),
  m({
    id: "daydream", nameKo: "한낮의 꿈 수수께끼", nameEn: "The Daydream Mystery", rarity: 5, identity: "witness", signatureOf: "cynthia-ii", category: "free",
    acquisition: "누적 출석 14일 차 무료 · 상설 독백",
    effects: [
      { label: "필살기 충전 효율", value: "+30%", rank: "1단계", evidence: ev("community", ["allthings-motives"], dbNote) },
      { label: "필살기 충전 효율", value: "+60%", rank: "5단계", evidence: ev("community", ["prydwen-chars"], dbNote) },
      { label: "기습기 후 공격력", value: "+10%, 16초", rank: null, evidence: ev("community", ["allthings-motives"], dbNote) },
    ],
    guide: { synergy: "신시아 2세는 필살기를 자주 돌릴수록 강합니다.", efficiency: "무료라 비용이 없습니다. 윗니스 서포터 누구에게나 줄 수 있습니다.", pullAdvice: "선택권을 여기에 쓰지 마세요. 출석으로 받습니다.", assumptions: "출석 이벤트를 14일 완료한다는 가정입니다." },
    evidence: ev("official", ["official-standard-monologue", "begchi-standard"]),
  }),
  m({
    id: "chivalry", nameKo: "기사도 수수께끼", nameEn: "The Chivalry Mystery", rarity: 5, identity: "guardian", signatureOf: "gratia", category: "standard", acquisition: std,
    effects: [
      { label: "최대 HP", value: "+16%", rank: null, evidence: ev("community", ["allthings-motives"], dbNote) },
      { label: "보호막 부여 시 팀 공격력·충전 효율", value: "각 +5%, 50초", rank: null, evidence: ev("community", ["allthings-motives"], "발동 조건이 회복이라는 자료도 있습니다.") },
    ],
    guide: { synergy: "보호막이 HP에 비례해 HP 증가가 곧 생존력입니다.", efficiency: "그라티아는 4성 동기로도 역할을 합니다.", pullAdvice: "딜러용 동기를 먼저 챙기고 남을 때 고르세요.", assumptions: "그라티아를 여러 파티에서 돌려 쓴다는 가정입니다." },
    evidence: ev("official", ["official-standard-monologue", "begchi-standard"]),
  }),
  m({
    id: "love-and-death", nameKo: "사랑과 죽음 수수께끼", nameEn: "The Love and Death Mystery", rarity: 5, identity: "victim", signatureOf: "morgane", category: "standard", acquisition: std,
    effects: [{ label: "필살기 충전 효율", value: "+30%", rank: "1단계", evidence: ev("verified", ["icy-morgane", "allthings-motives"]) }],
    guide: { synergy: "모르가네의 충전 효율 목표(125%)를 쉽게 맞춥니다.", efficiency: "공명 파티 전용이라 범용성이 낮습니다.", pullAdvice: "공명 딜러와 모르가네를 모두 쓸 때만 고려하세요.", assumptions: "공명 파티가 주력이라는 가정입니다." },
    evidence: ev("official", ["official-standard-monologue", "begchi-standard"]),
  }),
  m({
    id: "unrecognised-gear", nameKo: "은밀한 수레바퀴 수수께끼", nameEn: "The Unrecognised Gear Mystery", rarity: 5, identity: "guardian", signatureOf: "tinsley", category: "standard", acquisition: std,
    effects: [{ label: "격파 피해", value: "자료 충돌 (+20% / +30%)", rank: null, evidence: ev("unverified", ["allthings-motives", "begchi-tinsley"], "강화 단계 차이일 수 있습니다.") }],
    guide: { synergy: "틴슬리의 주력 능력치가 격파 피해입니다.", efficiency: "가디언 제압인 로른도 쓸 수 있어 범용성이 높습니다.", pullAdvice: "제압 캐릭터를 오래 쓸 계획이면 선택권 1순위 후보입니다.", assumptions: "틴슬리 또는 로른을 주력 제압으로 쓴다는 가정입니다." },
    evidence: ev("official", ["official-standard-monologue", "begchi-standard"]),
  }),
  m({ id: "little-mermaid", nameKo: null, nameEn: "The Little Mermaid Mystery", rarity: 5, evidence: ev("unverified", ["prydwen-chars"], "코델리아 대안으로 한 자료에만 등장합니다.") }),
  four("office", "사무실 수수께끼", "The Office Mystery", "outlaw", ["official-furnace", "gmtreks-4star"], { acquisition: "신데렐라 동기 픽업 확률 UP", evidence: ev("official", ["official-furnace"], "픽업 대상 여부는 공식, 추천은 커뮤니티 자료입니다.") }),
  four("false-sincerity", "거짓된 진심의 수수께끼", "The Duplicity Mystery", "witness", ["official-furnace", "begchi-standard"], { acquisition: "신데렐라 동기 픽업 확률 UP", evidence: ev("official", ["official-furnace"]) }),
  four("heart-rate", "심박수의 수수께끼", "The Heart Rate Mystery", null, ["official-furnace", "icy-morgane"], { acquisition: "신데렐라 동기 픽업 확률 UP", evidence: ev("official", ["official-furnace-rules", "icy-morgane"], listNote) }),
  four("curiosity", "탐구의 수수께끼", "The Curiosity Mystery", "hero", ["gmtreks-motives", "mobalytics-motives"], { signatureOf: "alf", effects: [{ label: "공격력", value: "+14% → +28%", rank: "1→5단계", evidence: ev("community", ["gmtreks-motives"], dbNote) }], acquisition: std4, evidence: ev("official", ["official-standard-monologue", "gmtreks-motives", "mobalytics-motives"], listNote) }),
  four("mind-palace", null, "The Mind Palace Mystery", "saviour", ["gmtreks-motives"], { effects: [{ label: "공격력", value: "+14% → +28%", rank: "1→5단계", evidence: ev("community", ["gmtreks-motives"], dbNote) }], evidence: ev("community", ["gmtreks-motives"], "공식 뽑기 목록에는 없는 이름입니다. 다른 경로로 얻거나 번역이 다를 수 있습니다.") }),
  four("flashbulb", "플래시의 수수께끼", "The Flashbulb Mystery", null, ["mobalytics-motives", "begchi-motives"], { signatureOf: "grimm", effects: [{ label: "필살기 충전 효율", value: "+42%", rank: "5단계", evidence: ev("community", ["icy-morgane"], dbNote) }], acquisition: std4, evidence: ev("official", ["official-standard-monologue", "mobalytics-motives", "begchi-motives"], listNote) }),
  four("silent-rain", "침묵의 비 수수께끼", "The Silent Rain Mystery", null, ["mobalytics-motives", "begchi-motives"], { signatureOf: "susan", effects: [{ label: "공격력", value: "+21%", rank: null, evidence: ev("community", ["spcalc-susan"], dbNote) }, { label: "끌어당길 때 팀 중력 피해", value: "중첩 증가 (수치 확인 중)", rank: null, evidence: ev("community", ["spcalc-susan"]) }], acquisition: std4, evidence: ev("official", ["official-standard-monologue", "mobalytics-motives", "begchi-motives"], listNote) }),
  four("undying-flesh", "불멸의 육신 수수께끼", "The Undying Flesh Mystery", null, ["gametoc-cinderella", "hako-motives"], { evidence: ev("community", ["gametoc-cinderella", "hako-motives"], "공식 뽑기 목록에는 없는 이름입니다. 다른 경로로 얻거나 번역이 다를 수 있습니다.") }),
  four("adolescence", "사춘기 수수께끼", "The Adolescence Mystery", null, ["prydwen-chars", "spb-builds"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue", "prydwen-chars", "spb-builds"], listNote) }),
  four("would-be-adult", "꼬마 어른 수수께끼", "The Would-Be Adult Mystery", null, ["mobalytics-motives", "spb-builds"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue", "mobalytics-motives", "spb-builds"], listNote) }),
  four("ivory-tower", "상아탑 수수께끼", "The Ivory Tower Mystery", null, ["mobalytics-motives", "game8-motives"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue", "mobalytics-motives", "game8-motives"], listNote) }),
  four("formalism", "형식주의 수수께끼", "The Formalism Mystery", null, ["mobalytics-motives", "spb-builds"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue", "mobalytics-motives", "spb-builds"], listNote) }),
  four("stolen-silver", null, "The Stolen Silver Mystery", null, ["spb-builds", "game8-rex"], { evidence: ev("community", ["spb-builds", "game8-rex"], "공식 뽑기 목록에는 없는 이름입니다. 다른 경로로 얻거나 번역이 다를 수 있습니다.") }),
  four("stray-dogs", "들개 팸 수수께끼", null, null, ["begchi-motives"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue", "begchi-motives"], listNote) }),
  four("insight", "통찰의 수수께끼", null, null, ["begchi-motives"], { evidence: ev("unverified", ["begchi-motives"], "알프용으로 추천됩니다. 영문명을 확인하지 못해 다른 항목과 같은 동기일 수 있습니다.") }),
  four("machine-creature", "기계 피조물 수수께끼", null, "outlaw", ["spt-ko"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue", "spt-ko"], listNote) }),
  four("hatching-chick", "껍질을 깨는 아기 새 수수께끼", null, "hero", ["spt-ko"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue", "spt-ko"], listNote) }),
  m({ id: "red-riding-hood", nameKo: null, nameEn: "The Little Red Riding Hood Mystery", rarity: null, evidence: ev("unverified", ["prydwen-chars"], "벤담용으로 언급됩니다. 등급을 확인하지 못했습니다.") }),
  m({ id: "sleeping-beauty", nameKo: null, nameEn: "The Sleeping Beauty Mystery", rarity: null, evidence: ev("unverified", ["spb-builds"], "그림용으로 한 자료에만 등장합니다.") }),
  m({ id: "snow-white", nameKo: null, nameEn: "The Snow White Mystery", rarity: null, evidence: ev("unverified", ["game8-motives"], "구시아용으로 언급됩니다.") }),
  m({ id: "shadowed-cult", nameKo: "비밀 교단 수수께끼", nameEn: "The Shadowed Cult Mystery", rarity: 3, acquisition: three, evidence: ev("official", ["official-standard-monologue", "prydwen-chars"], "국문·영문 이름은 뜻을 보고 연결했습니다.") }),
  // 공식 목록에 이름만 실린 동기. 클래스와 효과는 확인되면 채운다.
  ...([["strange-scales", "낯선 비늘"], ["clever-tricks", "잔머리"], ["withered-pansy", "시든 팬지"], ["thriving-light", "번성하는 빛"], ["fine-stitches", "촘촘한 바늘땀"], ["newborn-festival", "신생 축제"], ["first-madonna", "최초의 성모"], ["festival-drink", "축제의 시원한 음료"], ["seance", "죽은 자의 강령"], ["underground-tube", "지하 관의"], ["hunters-eye", "사냥꾼의 눈"]] as const).map(([id, name]) => four(id, `${name} 수수께끼`, null, null, ["official-standard-monologue"], { acquisition: std4, evidence: ev("official", ["official-standard-monologue"], onlyName) })),
  ...([["protection", "수호의"], ["coin", "동전의"], ["lead-shot", "납탄의"], ["richness", "농후함의"], ["confusion", "혼란의"], ["heretic", "이단자의"], ["light-speed", "광속의"], ["pincer", "집게발의"], ["sweet-song", "고운 노래의"], ["rich-scent", "풍성한 향의"], ["biting-wind", "칼바람의"], ["scream", "비명의"], ["merit", "공훈의"], ["fortune", "거액의"], ["brokentail", "브로큰테일"], ["cannon-roar", "포성의"], ["treasure-box", "보물함"]] as const).map(([id, name]) => m({ id, nameKo: `${name} 수수께끼`, nameEn: null, rarity: 3, acquisition: three, evidence: ev("official", ["official-standard-monologue"], onlyName) })),
];

export const motiveById = new Map(motives.map((x) => [x.id, x]));
export const motiveName = (x: Pick<Motive, "nameKo" | "nameEn">) => x.nameKo ?? x.nameEn ?? "이름 확인 중";
