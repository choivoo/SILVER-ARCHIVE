/**
 * 뽑기 확률 모델.
 *
 * 공개된 값: 기본 확률, 66회째부터 매회 상승, 확정 직전 회차의 확률, 확정 회차, (일부) 종합 확률.
 * 비공개 값: 66회째와 확정 직전 사이의 회차별 확률.
 *
 * 비공개 구간은 base + (ceiling - base) * t^k 로 두고, 공식 종합 확률과 맞도록 k를 역산한다.
 * 결과는 '추정'이며, 단조 증가라는 사실만으로 정해지는 하한·상한을 함께 제공한다.
 */
export type GachaKind = "limited-character" | "limited-motive" | "standard-character" | "standard-motive" | "beginner";
export type Curve = "estimate" | "lower" | "upper";

export interface GachaRule {
  kind: GachaKind;
  label: string;
  ticket: string;
  base: number | null;
  softStart: number | null;
  /** 확정 직전 회차의 확률 */
  ceiling: number | null;
  pity: number;
  consolidated: number | null;
  /** 이 뽑기로 얻을 수 있는 목표 개수 상한 */
  maxTarget: number;
  crystalsPerDraw: number;
  target: string;
  sources: string[];
}

export const CRYSTALS_PER_DRAW = 160;

export const gachaRules: Record<GachaKind, GachaRule> = {
  "limited-character": { kind: "limited-character", label: "한정 캐릭터 (공연)", ticket: "판별 탄환", base: 0.004, softStart: 66, ceiling: 0.3, pity: 100, consolidated: 0.014, maxTarget: 10, crystalsPerDraw: 160, target: "픽업 5성 캐릭터", sources: ["official-ant-revenge-rules", "official-letter-376"] },
  "limited-motive": { kind: "limited-motive", label: "한정 동기 (독백)", ticket: "추리 탄환", base: 0.004, softStart: 66, ceiling: 0.144, pity: 80, consolidated: 0.015, maxTarget: 10, crystalsPerDraw: 160, target: "픽업 5성 동기", sources: ["official-furnace-rules", "official-letter-376"] },
  "standard-character": { kind: "standard-character", label: "상설 캐릭터", ticket: "재연의 탄환", base: 0.008, softStart: 66, ceiling: 0.358, pity: 80, consolidated: 0.018, maxTarget: 10, crystalsPerDraw: 160, target: "상설 5성 캐릭터 1명", sources: ["official-standard-repertoire", "official-letter-376"] },
  "standard-motive": { kind: "standard-motive", label: "상설 동기", ticket: "재연의 탄환", base: 0.008, softStart: 66, ceiling: 0.358, pity: 80, consolidated: 0.018, maxTarget: 10, crystalsPerDraw: 160, target: "상설 5성 동기 1개", sources: ["official-standard-monologue", "official-letter-376"] },
  beginner: { kind: "beginner", label: "초보자 (데뷔 공연)", ticket: "재연의 탄환", base: 0.008, softStart: null, ceiling: null, pity: 50, consolidated: 0.024, maxTarget: 1, crystalsPerDraw: 128, target: "상설 5성 캐릭터 1명", sources: ["official-debut"] },
};

function buildRates(rule: GachaRule, exponent: number, curve: Curve): number[] {
  const { base, softStart, ceiling, pity } = rule;
  if (base === null || softStart === null || ceiling === null) return [];
  const last = pity - 1;
  return Array.from({ length: pity }, (_, i) => {
    const n = i + 1;
    if (n >= pity) return 1;
    if (n < softStart) return base;
    if (n === last) return ceiling;
    if (curve === "lower") return base;
    if (curve === "upper") return ceiling;
    const t = (n - (softStart - 1)) / (last - (softStart - 1));
    return base + (ceiling - base) * t ** exponent;
  });
}

/** 확정 주기 하나의 평균 뽑기 수 */
export function expectedPerCycle(rates: number[], pity = 0): number {
  let survive = 1;
  let total = 0;
  for (let i = pity; i < rates.length; i++) {
    total += survive;
    survive *= 1 - rates[i]!;
  }
  return total;
}

function calibrate(rule: GachaRule): number {
  if (rule.consolidated === null) return 1;
  const goal = 1 / rule.consolidated;
  let lo = 0.02;
  let hi = 50;
  // 지수가 클수록 늦게 오르므로 평균 뽑기 수가 단조 증가한다.
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (expectedPerCycle(buildRates(rule, mid, "estimate")) < goal) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

const exponents = new Map<GachaKind, number>();
export function rateTable(kind: GachaKind, curve: Curve = "estimate"): number[] {
  const rule = gachaRules[kind];
  let k = exponents.get(kind);
  if (k === undefined) {
    k = calibrate(rule);
    exponents.set(kind, k);
  }
  return buildRates(rule, k, curve);
}

export interface GachaInput { kind: GachaKind; pity: number; draws: number; target: number }
export interface GachaResult {
  probability: number;
  /** distribution[k] = 정확히 k개 획득 (마지막 칸은 target개 이상) */
  distribution: number[];
  /** cumulative[n] = n회 안에 target개 이상 획득할 확률 */
  cumulative: number[];
  maxDraws: number;
  expectedDraws: number;
}

export const MAX_DRAWS = 2000;
export const MAX_TARGET = 10;

export function validateGachaInput({ kind, pity, draws, target }: GachaInput): string | null {
  const rule = gachaRules[kind];
  if (!rule) return "뽑기 종류가 올바르지 않습니다.";
  if (!Number.isInteger(pity) || pity < 0 || pity >= rule.pity) return `누적 횟수는 0~${rule.pity - 1} 사이의 정수여야 합니다.`;
  if (!Number.isInteger(draws) || draws < 0 || draws > MAX_DRAWS) return `뽑기 횟수는 0~${MAX_DRAWS} 사이의 정수여야 합니다.`;
  if (!Number.isInteger(target) || target < 1 || target > rule.maxTarget) return rule.maxTarget === 1 ? "이 뽑기의 목표 개수는 1개만 가능합니다." : `목표 개수는 1~${rule.maxTarget} 사이의 정수여야 합니다.`;
  return null;
}

export const maxDrawsFor = (kind: GachaKind, pity: number, target: number) => gachaRules[kind].pity * target - pity;

/** (획득 수, 누적 횟수) 상태의 확률 분포를 뽑기마다 갱신하는 정확 계산 */
export function calculateGacha(input: GachaInput, curve: Curve = "estimate"): GachaResult {
  const error = validateGachaInput(input);
  if (error) throw new RangeError(error);
  const rates = rateTable(input.kind, curve);
  if (rates.length === 0) throw new RangeError("확률이 공개되지 않은 뽑기입니다.");
  const { pity, draws, target } = input;
  const P = rates.length;
  let state = Array.from({ length: target }, () => new Float64Array(P));
  state[0]![pity] = 1;
  let done = 0;
  const cumulative = [0];
  for (let d = 0; d < draws; d++) {
    const next = Array.from({ length: target }, () => new Float64Array(P));
    for (let got = 0; got < target; got++) {
      for (let c = 0; c < P; c++) {
        const mass = state[got]![c]!;
        if (mass === 0) continue;
        const hit = mass * rates[c]!;
        if (got + 1 >= target) done += hit;
        else next[got + 1]![0]! += hit;
        if (c + 1 < P) next[got]![c + 1]! += mass - hit;
      }
    }
    state = next;
    cumulative.push(Math.min(1, done));
  }
  const distribution = state.map((row) => row.reduce((a, b) => a + b, 0));
  distribution.push(Math.min(1, done));
  return {
    probability: Math.min(1, done), distribution, cumulative,
    maxDraws: maxDrawsFor(input.kind, pity, target),
    expectedDraws: expectedPerCycle(rates, pity) + (target - 1) * expectedPerCycle(rates),
  };
}

/** 재현 가능한 난수 (mulberry32) */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface SimulatedDraw { index: number; pity: number; hit: boolean }
export function simulate(kind: GachaKind, draws: number, startPity: number, seed: number): { log: SimulatedDraw[]; endPity: number } {
  const rates = rateTable(kind);
  if (rates.length === 0) throw new RangeError("확률이 공개되지 않은 뽑기입니다.");
  const rand = seededRandom(seed);
  let pity = clampPity(startPity, rates.length);
  const log: SimulatedDraw[] = [];
  for (let i = 1; i <= draws; i++) {
    const hit = rand() < rates[pity]!;
    log.push({ index: i, pity: pity + 1, hit });
    pity = hit ? 0 : pity + 1;
  }
  return { log, endPity: pity };
}
const clampPity = (p: number, len: number) => Math.min(len - 1, Math.max(0, Math.trunc(p) || 0));

export interface PlannerInput { crystals: number; tickets: number; expectedCrystals: number; expectedTickets: number; purchasedCrystals: number }
export function planDraws(i: PlannerInput) {
  const crystals = i.crystals + i.expectedCrystals + i.purchasedCrystals;
  const fromCrystals = Math.floor(crystals / CRYSTALS_PER_DRAW);
  return { total: fromCrystals + i.tickets + i.expectedTickets, fromCrystals, leftover: crystals % CRYSTALS_PER_DRAW };
}

/** 리세마라: 1회 성공률과 시간으로 기대 시간 계산 */
export function rerollEstimate({ kind, draws, minutesPerRun }: { kind: GachaKind; draws: number; minutesPerRun: number }) {
  const p = calculateGacha({ kind, pity: 0, draws, target: 1 }).probability;
  if (p <= 0) return { successRate: 0, expectedRuns: Infinity, expectedMinutes: Infinity, runsFor90: Infinity };
  return { successRate: p, expectedRuns: 1 / p, expectedMinutes: minutesPerRun / p, runsFor90: p >= 1 ? 1 : Math.ceil(Math.log(0.1) / Math.log(1 - p)) };
}
