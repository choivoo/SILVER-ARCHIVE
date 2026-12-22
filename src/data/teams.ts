import type { Rotation, RotationStep, Team } from "@/types/schema";
import { ev } from "./sources";

const game = ev("verified", ["roonby-teams", "gmtreks-teams", "allthings-teams"], "게임 내 동료 화면의 추천 편성으로 소개된 구성입니다.");
type T = Partial<Team> & Pick<Team, "id" | "nameKo" | "members" | "synergy">;
const t = (x: T): Team => ({ lead: x.members[0]!, origin: "in-game", playstyle: "skill", freeToPlay: false, difficulty: "normal", requiredMotives: "필수 동기 없음. 전용 동기는 있으면 좋은 수준입니다.", alternatives: [], rotationId: null, evidence: game, ...x });
const com = (ids: string[], note?: string) => ({ origin: "community" as const, evidence: ev("community", ids, note) });

export const teams: Team[] = [
  t({ id: "cinderella-standard", nameKo: "신데렐라 표준", members: ["cinderella", "cordelia", "argos", "cynthia-ii"], rotationId: "cinderella-beginner", synergy: "코델리아가 그로기를 열면 아르고스와 신시아 2세의 버프를 받은 신데렐라가 강화 차지 공격을 꽂습니다. 회복 담당이 없어 회피와 패링이 중요합니다.", difficulty: "hard", alternatives: [{ slot: "아르고스", use: "그라티아 또는 퍼소", reason: "생존이 불안할 때" }, { slot: "코델리아", use: "틴슬리", reason: "더 빠른 그로기" }] }),
  t({ id: "cinderella-shield", nameKo: "신데렐라 보호막", members: ["cinderella", "cordelia", "susan", "gratia"], rotationId: "cinderella-beginner", synergy: "그라티아의 보호막이 긴 연계를 지켜 줍니다. 수잔이 적을 모아 광역 피해를 돕습니다.", difficulty: "easy", alternatives: [{ slot: "그라티아", use: "퍼소", reason: "스토리로 얻는 회복 담당" }, { slot: "수잔", use: "신시아 2세", reason: "범용 버프" }] }),
  t({ id: "cinderella-premium", nameKo: "신데렐라 고투자", members: ["cinderella", "tinsley", "cynthia-ii", "gratia"], rotationId: "cinderella-advanced", synergy: "가장 빠른 제압인 틴슬리가 그로기 창을 자주 엽니다. 보호막과 범용 버프까지 네 자리가 모두 채워집니다.", ...com(["game8-implements", "prydwen-chars", "spb-builds"], "여러 공략이 최상위 편성으로 꼽습니다."), alternatives: [{ slot: "틴슬리", use: "코델리아", reason: "무료이며 연소 강화" }, { slot: "그라티아", use: "퍼소", reason: "무료 회복" }] }),
  t({ id: "cinderella-core", nameKo: "신데렐라 4역할", members: ["cinderella", "cordelia", "cynthia-ii", "gratia"], rotationId: "cinderella-beginner", synergy: "딜·제압·지원·생존을 한 명씩 맡는 교과서 편성입니다.", difficulty: "easy", ...com(["gamey-party", "spb-builds"]), alternatives: [{ slot: "그라티아", use: "퍼소 또는 페시", reason: "4성 생존 담당" }] }),
  t({ id: "cinderella-f2p", nameKo: "신데렐라 무과금", members: ["cinderella", "cynthia-ii", "alf", "firtho"], rotationId: "cinderella-beginner", freeToPlay: true, synergy: "신데렐라 외에는 모두 무료로 얻습니다. 알프가 연소 공명을 함께 채웁니다.", difficulty: "easy", ...com(["spb-builds"]), alternatives: [{ slot: "알프", use: "코델리아", reason: "무료 지급이며 그로기를 맡음" }] }),
  t({ id: "cinderella-red-rose", nameKo: "신데렐라·붉은 장미", members: ["cinderella", "cordelia", "red-rose", "gratia"], synergy: "연소 셋을 묶어 치명타 피해와 연소 피해를 한 명에게 몰아줍니다. 1월 4일 이후에 만들 수 있습니다.", ...com(["gamsgo-redrose"], "붉은 장미 출시 전 예상 편성입니다."), alternatives: [{ slot: "그라티아", use: "퍼소", reason: "무료 회복" }] }),
  t({ id: "detective-stun", nameKo: "탐정 제압", members: ["detective", "captain-kaboom", "susan", "firtho"], rotationId: "detective-beginner", freeToPlay: true, synergy: "덜커덩 팀장이 그로기를 열고 수잔이 적을 모읍니다. 탐정이 관통 사격으로 마무리합니다.", difficulty: "easy", alternatives: [{ slot: "덜커덩 팀장", use: "틴슬리", reason: "더 빠른 그로기" }, { slot: "퍼소", use: "페시", reason: "중력 공명" }] }),
  t({ id: "detective-start", nameKo: "탐정 스토리 편성", members: ["detective", "lorin", "alf", "firtho"], rotationId: "detective-beginner", freeToPlay: true, synergy: "스토리와 초반 지급만으로 완성됩니다. 첫날에 쓰기 좋습니다.", difficulty: "easy", alternatives: [{ slot: "알프", use: "신시아 2세", reason: "출석으로 얻는 즉시 교체" }] }),
  t({ id: "detective-gravity", nameKo: "탐정 중력", members: ["detective", "tinsley", "susan", "feys"], rotationId: "detective-advanced", synergy: "중력 셋이 공명 게이지를 함께 채우고 틴슬리가 그로기를 맡습니다.", ...com(["gamey-party", "warkingmom-detective"]), alternatives: [{ slot: "틴슬리", use: "덜커덩 팀장", reason: "4성 제압" }] }),
  t({ id: "detective-cordelia", nameKo: "탐정 완전 무과금", members: ["detective", "cordelia", "susan", "firtho"], rotationId: "detective-beginner", freeToPlay: true, synergy: "네 명 모두 뽑기 없이 얻습니다.", difficulty: "easy", ...com(["allthings-teams"]), alternatives: [{ slot: "코델리아", use: "덜커덩 팀장", reason: "그로기 속도" }] }),
  t({ id: "rex-suggested", nameKo: "렉스 공명", members: ["rex", "lorin", "cynthia-ii", "morgane"], rotationId: "rex-beginner", playstyle: "resonance", difficulty: "hard", synergy: "로른이 그로기를 열고 모르가네가 공명 치명타를 올립니다. 회복이 없습니다.", alternatives: [{ slot: "모르가네", use: "그림", reason: "전격 피해 지원" }, { slot: "신시아 2세", use: "그라티아", reason: "생존" }] }),
  t({ id: "rex-fulmen", nameKo: "렉스 전격", members: ["rex", "lorin", "grimm", "gratia"], rotationId: "rex-beginner", playstyle: "resonance", synergy: "전격 셋이 초전도 공명을 자주 터뜨립니다. 그라티아가 생존과 충전을 맡습니다.", ...com(["gamerant-rex", "gamey-party"]), alternatives: [{ slot: "그라티아", use: "퍼소", reason: "무료 회복" }] }),
  t({ id: "tinsley-resonance", nameKo: "틴슬리 공명", members: ["tinsley", "lorin", "grimm", "cynthia-ii"], playstyle: "resonance", difficulty: "hard", synergy: "제압 둘로 그로기를 반복해서 엽니다. 회복이 없습니다.", alternatives: [{ slot: "로른", use: "그라티아", reason: "생존" }] }),
  t({ id: "bentham-suggested", nameKo: "벤담·렉스 이중 딜러", members: ["bentham", "lorin", "rex", "feys"], playstyle: "resonance", synergy: "응결과 전격 두 공명을 번갈아 터뜨립니다.", alternatives: [{ slot: "렉스", use: "아르고스", reason: "응결 피해 집중" }] }),
  t({ id: "bentham-f2p", nameKo: "벤담 4성 공명", members: ["bentham", "argos", "morgane", "firtho"], playstyle: "resonance", freeToPlay: false, synergy: "아르고스가 응결 피해를, 모르가네가 공명 치명타를 올립니다.", ...com(["icy-morgane"], "모르가네는 상시 5성이라 완전 무과금은 아닙니다."), alternatives: [{ slot: "모르가네", use: "구시아 또는 로른", reason: "4성 대체" }] }),
  t({ id: "bentham-argos", nameKo: "벤담·아르고스", members: ["bentham", "argos", "lorin", "gratia"], playstyle: "resonance", synergy: "4성 응결 콤비에 제압과 생존을 붙인 안정적인 편성입니다.", difficulty: "easy", ...com(["spb-builds"]), alternatives: [{ slot: "그라티아", use: "퍼소", reason: "무료 회복" }] }),
  t({ id: "alf-morgane", nameKo: "알프 공명", members: ["alf", "tinsley", "morgane", "gratia"], playstyle: "resonance", synergy: "모르가네의 버프를 받은 알프가 공명 한 방을 노립니다.", ...com(["icy-morgane"]), alternatives: [{ slot: "틴슬리", use: "로른", reason: "무료 제압" }] }),
  t({ id: "cordelia-stun", nameKo: "4성 그로기", members: ["cordelia", "lorin", "grimm", "feys"], freeToPlay: true, synergy: "모두 4성입니다. 제압 둘이 그로기를 반복합니다.", alternatives: [{ slot: "페시", use: "퍼소", reason: "스토리 지급" }] }),
  t({ id: "kaboom-stun", nameKo: "덜커덩 그로기", members: ["captain-kaboom", "cordelia", "detective", "gratia"], synergy: "두 제압이 연 틈에 탐정이 마무리합니다.", alternatives: [{ slot: "그라티아", use: "퍼소", reason: "무료 회복" }] }),
  t({ id: "gratia-double-sustain", nameKo: "그라티아 이중 생존", members: ["gratia", "captain-kaboom", "detective", "firtho"], synergy: "생존 담당이 둘이라 느리지만 안전합니다.", difficulty: "easy", alternatives: [{ slot: "퍼소", use: "수잔", reason: "화력 보강" }] }),
  t({ id: "gratia-susan", nameKo: "그라티아 안정", members: ["gratia", "captain-kaboom", "detective", "susan"], synergy: "보호막 안에서 탐정이 여유 있게 게이지를 채웁니다.", difficulty: "easy", alternatives: [{ slot: "덜커덩 팀장", use: "틴슬리", reason: "그로기 속도" }] }),
  t({ id: "gucia-resonance", nameKo: "구시아 공명", members: ["gucia", "lorin", "cynthia-ii", "feys"], playstyle: "resonance", synergy: "정화 둘이 공명을 함께 채웁니다. 전담 딜러가 없어 화력은 낮습니다.", alternatives: [{ slot: "구시아", use: "렉스", reason: "메인 딜러 확보" }] }),
];
export const teamById = new Map(teams.map((x) => [x.id, x]));

type S = [string, RotationStep["action"], string, Partial<RotationStep>?];
const steps = (rows: S[]): RotationStep[] => rows.map(([characterId, action, note, extra]) => ({ characterId, action, note, duration: null, resourceCost: null, resourceGain: null, buffName: null, buffDuration: null, cooldown: null, ...extra }));

export const rotations: Rotation[] = [
  {
    id: "cinderella-beginner", nameKo: "신데렐라 입문 사이클", characterId: "cinderella", level: "beginner",
    steps: steps([
      ["cordelia", "skill", "필살기 게이지와 그로기를 함께 쌓습니다."], ["cinderella", "assault", "교체 진입 공격으로 시작합니다."], ["cinderella", "basic", "기본 공격으로 복수의 불꽃을 쌓습니다."],
      ["cinderella", "skill", "불꽃을 과열로 바꿉니다."], ["cinderella", "ultimate", "게이지가 찼다면 바로 씁니다."], ["cinderella", "charged", "과열 120에서 공격을 길게 누릅니다."],
    ]),
    tips: ["필살기를 아끼려다 놓치지 말고 차는 대로 쓰세요.", "과열이 120이 되기 전에는 길게 누르지 않습니다."], recovery: "맞아서 끊겼다면 기본 공격으로 불꽃부터 다시 쌓으세요.",
    evidence: ev("community", ["spb-builds", "gametoc-cinderella"], "순서는 공략 자료를 정리했습니다. 동작별 시간은 확인된 값이 없습니다."),
  },
  {
    id: "cinderella-advanced", nameKo: "신데렐라 숙련 사이클", characterId: "cinderella", level: "advanced",
    steps: steps([
      ["gratia", "skill", "보호막을 먼저 씌웁니다.", { buffName: "보호막", buffDuration: 50 }], ["cynthia-ii", "ultimate", "은수저 세트로 팀 공격력을 올립니다.", { buffName: "팀 공격력", buffDuration: 50 }],
      ["tinsley", "charged", "삼연 강철탄을 준비합니다."], ["tinsley", "skill", "표식을 겁니다."], ["tinsley", "ultimate", "표식을 터뜨려 그로기를 엽니다."],
      ["cinderella", "execution", "그로기 상태의 적을 처형합니다."], ["cinderella", "ultimate", "치명타 피해 버프를 켭니다.", { buffName: "불씨와 불꽃", buffDuration: 20 }], ["cinderella", "basic", "불꽃을 쌓습니다."], ["cinderella", "skill", "과열로 바꿉니다."], ["cinderella", "charged", "과열 120에서 강화 차지 공격."],
    ]),
    tips: ["신데렐라를 미리 과열 상태로 만들어 두면 그로기 창을 전부 화력에 쓸 수 있습니다.", "틴슬리가 강철탄을 쏘는 동안에는 교체하지 마세요."], recovery: "그로기를 놓쳤다면 틴슬리로 돌아가 표식부터 다시 겁니다.",
    evidence: ev("estimated", ["spb-builds", "gmtreks-sets", "begchi-tinsley"], "캐릭터별 공략을 이어 붙인 편성 사이클입니다. 버프 시간만 자료로 확인했습니다."),
  },
  {
    id: "detective-beginner", nameKo: "탐정 입문 사이클", characterId: "detective", level: "beginner",
    steps: steps([["detective", "assault", "진입하면서 탄약을 얻습니다."], ["detective", "basic", "연계를 끝까지 이어 탄약을 채웁니다."], ["detective", "skill", "탄약을 써서 게이지를 올립니다."], ["detective", "ultimate", "차는 대로 사용합니다."], ["detective", "charged", "게이지가 가득 차면 관통 사격."]]),
    tips: ["패링 반격으로도 탄약을 얻습니다.", "게이지가 차기 전의 차지 공격은 효율이 낮습니다."], recovery: "탄약이 떨어지면 다른 캐릭터로 바꿨다가 기습기로 다시 들어오세요.",
    evidence: ev("community", ["spb-builds", "warkingmom-detective"]),
  },
  {
    id: "detective-advanced", nameKo: "탐정 숙련 사이클", characterId: "detective", level: "advanced",
    steps: steps([
      ["susan", "assault", "팀 피해 증폭을 켭니다.", { buffName: "팀 피해 증폭 8%" }], ["susan", "ultimate", "중력 피해를 올립니다.", { buffName: "중력 피해 15%" }], ["tinsley", "skill", "표식을 겁니다."], ["tinsley", "ultimate", "그로기를 엽니다."],
      ["detective", "assault", "탄약을 얻으며 진입합니다."], ["detective", "execution", "처형으로 마무리 창을 엽니다."], ["detective", "ultimate", "치명타 피해 버프를 켭니다.", { buffName: "불씨와 불꽃", buffDuration: 20 }], ["detective", "skill", "게이지를 채웁니다."], ["detective", "charged", "관통 사격."],
    ]),
    tips: ["교체 전에 탐정의 게이지를 절반쯤 채워 두세요."], recovery: "게이지가 모자라면 기본 공격 한 세트를 추가합니다.", evidence: ev("estimated", ["spb-builds", "gmtreks-4star"], "편성 전체의 순서는 추정입니다."),
  },
  {
    id: "rex-beginner", nameKo: "렉스 입문 사이클", characterId: "rex", level: "beginner",
    steps: steps([["grimm", "skill", "배터리를 채웁니다."], ["grimm", "ultimate", "팀 버프를 켭니다.", { buffName: "그림 버프" }], ["lorin", "skill", "그로기를 쌓습니다."], ["rex", "basic", "분노를 모읍니다."], ["rex", "skill", "분노를 소모합니다."], ["rex", "ultimate", "분노를 다시 채웁니다."], ["rex", "skill", "한 번 더 소모합니다."]]),
    tips: ["필살기는 분노를 다 쓴 다음에 눌러야 낭비가 없습니다."], recovery: "분노가 비었고 필살기도 없으면 그림으로 돌아가 버프를 갱신하세요.", evidence: ev("community", ["spb-builds", "gamerant-rex"]),
  },
  {
    id: "rex-advanced", nameKo: "렉스 숙련 사이클", characterId: "rex", level: "advanced",
    steps: steps([["gratia", "skill", "보호막을 씌웁니다.", { buffName: "보호막", buffDuration: 50 }], ["grimm", "skill", "배터리 1"], ["grimm", "skill", "배터리 2"], ["grimm", "charged", "완벽한 한 컷"], ["grimm", "ultimate", "팀 버프를 켭니다.", { buffName: "은수저 공격력", buffDuration: 50 }], ["lorin", "charged", "차지 도중 교체해 동시 전투를 노립니다."], ["rex", "execution", "그로기 적을 처형합니다."], ["rex", "skill", "분노를 소모합니다."], ["rex", "ultimate", "분노를 채웁니다."], ["rex", "skill", "다시 소모합니다."]]),
    tips: ["그림은 필드 밖에서도 팀원의 기습기에 맞춰 사진을 찍습니다."], recovery: "그로기가 늦으면 로른을 한 번 더 넣으세요.", evidence: ev("estimated", ["gamerant-rex", "spb-builds"], "편성 전체의 순서는 추정입니다."),
  },
  {
    id: "tinsley-beginner", nameKo: "틴슬리 제압 사이클", characterId: "tinsley", level: "beginner",
    steps: steps([["tinsley", "charged", "삼연 강철탄 준비"], ["tinsley", "skill", "표식 부여"], ["tinsley", "basic", "강철탄 발사. 끝까지 교체하지 않습니다."], ["tinsley", "ultimate", "표식을 터뜨립니다."]]),
    tips: ["발사 도중 교체하면 손해입니다."], recovery: "맞아서 끊기면 차지 공격부터 다시 합니다.", evidence: ev("community", ["spb-builds", "begchi-tinsley"]),
  },
  {
    id: "grimm-beginner", nameKo: "그림 지원 사이클", characterId: "grimm", level: "beginner",
    steps: steps([["grimm", "skill", "배터리 1"], ["grimm", "skill", "배터리 2"], ["grimm", "charged", "완벽한 한 컷"], ["grimm", "ultimate", "팀 버프"], ["rex", "assault", "렉스로 교체합니다."]]),
    tips: ["렉스가 싸우는 동안에도 그림은 기습기에 반응합니다."], recovery: "필살기가 덜 찼다면 렉스를 먼저 넣고 다음 순서에 버프를 겁니다.", evidence: ev("community", ["spb-builds"]),
  },
];
export const rotationById = new Map(rotations.map((r) => [r.id, r]));
