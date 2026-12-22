import { describe, expect, it } from "vitest";
import { calculateGacha, expectedPerCycle, gachaRules, maxDrawsFor, planDraws, rateTable, rerollEstimate, simulate, validateGachaInput, type GachaKind } from "@/lib/gacha";

const kinds = (Object.keys(gachaRules) as GachaKind[]).filter((k) => gachaRules[k].softStart !== null);
describe("확률표", () => {
  it.each(kinds)("%s: 공개 값과 종합 확률에 맞는다", (k) => {
    const r = gachaRules[k], t = rateTable(k);
    expect(t).toHaveLength(r.pity);
    expect(t[0]).toBe(r.base);
    expect(t[r.softStart! - 2]).toBe(r.base);
    expect(t[r.softStart! - 1]!).toBeGreaterThan(r.base!);
    expect(t[r.pity - 2]).toBe(r.ceiling);
    expect(t[r.pity - 1]).toBe(1);
    expect(1 / expectedPerCycle(t)).toBeCloseTo(r.consolidated!, 6);
    for (let i = 1; i < t.length; i++) expect(t[i]!).toBeGreaterThanOrEqual(t[i - 1]!);
  });
});
describe("뽑기 계산", () => {
  const kind = "limited-character" as const;
  it("0회면 0%", () => { const r = calculateGacha({ kind, pity: 0, draws: 0, target: 1 }); expect(r.probability).toBe(0); expect(r.distribution).toEqual([1, 0]); });
  it("1회는 기본 확률", () => expect(calculateGacha({ kind, pity: 0, draws: 1, target: 1 }).probability).toBeCloseTo(0.004, 12));
  it("상승 전 구간은 닫힌 식과 같다", () => expect(calculateGacha({ kind, pity: 0, draws: 65, target: 1 }).probability).toBeCloseTo(1 - 0.996 ** 65, 12));
  it("확정 직전 회차 경계", () => {
    expect(calculateGacha({ kind, pity: 0, draws: 99, target: 1 }).probability).toBeLessThan(1);
    expect(calculateGacha({ kind, pity: 0, draws: 100, target: 1 }).probability).toBeCloseTo(1, 12);
    expect(calculateGacha({ kind, pity: 99, draws: 1, target: 1 }).probability).toBeCloseTo(1, 12);
    expect(calculateGacha({ kind, pity: 98, draws: 1, target: 1 }).probability).toBeCloseTo(0.3, 12);
  });
  it.each(kinds)("%s: 여러 개 목표도 최대 횟수에서 확정", (k) => {
    for (const target of [1, 2, 10]) {
      const max = maxDrawsFor(k, 30, target);
      expect(calculateGacha({ kind: k, pity: 30, draws: max, target }).probability).toBeCloseTo(1, 9);
      if (target < 3) expect(calculateGacha({ kind: k, pity: 30, draws: max - 1, target }).probability).toBeLessThan(1);
    }
  });
  it("분포의 합은 1, 누적은 단조 증가", () => {
    const r = calculateGacha({ kind, pity: 12, draws: 250, target: 4 });
    expect(r.distribution.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
    for (let i = 1; i < r.cumulative.length; i++) expect(r.cumulative[i]!).toBeGreaterThanOrEqual(r.cumulative[i - 1]!);
  });
  it("하한 ≤ 추정 ≤ 상한", () => {
    const i = { kind, pity: 0, draws: 85, target: 1 };
    const [l, e, u] = (["lower", "estimate", "upper"] as const).map((c) => calculateGacha(i, c).probability);
    expect(l!).toBeLessThan(e!); expect(e!).toBeLessThan(u!);
  });
  it("잘못된 입력을 거른다", () => {
    const ok = { kind, pity: 0, draws: 10, target: 1 };
    expect(validateGachaInput(ok)).toBeNull();
    for (const bad of [{ pity: -1 }, { pity: 100 }, { pity: 1.5 }, { draws: -1 }, { draws: 2001 }, { draws: NaN }, { target: 0 }, { target: 11 }]) {
      expect(validateGachaInput({ ...ok, ...bad })).toBeTruthy();
      expect(() => calculateGacha({ ...ok, ...bad })).toThrow(RangeError);
    }
  });
  it("확률 미공개 뽑기는 계산을 거부한다", () => expect(() => calculateGacha({ kind: "beginner", pity: 0, draws: 10, target: 1 })).toThrow());
});
describe("시뮬레이터", () => {
  it("같은 시드는 같은 결과", () => { expect(simulate("limited-character", 300, 0, 7)).toEqual(simulate("limited-character", 300, 0, 7)); expect(simulate("limited-character", 300, 0, 7)).not.toEqual(simulate("limited-character", 300, 0, 8)); });
  it("확정 횟수를 넘기지 않고 장기 비율이 종합 확률에 수렴", () => {
    const { log } = simulate("limited-character", 300000, 0, 42);
    expect(Math.max(...log.filter((l) => l.hit).map((l) => l.pity))).toBeLessThanOrEqual(100);
    expect(log.filter((l) => l.hit).length / log.length).toBeCloseTo(0.014, 3);
  });
});
describe("재화·리세마라", () => {
  it("160개당 1회, 나머지 보존", () => { expect(planDraws({ crystals: 159, tickets: 0, expectedCrystals: 0, expectedTickets: 0, purchasedCrystals: 0 })).toEqual({ total: 0, fromCrystals: 0, leftover: 159 }); expect(planDraws({ crystals: 100, tickets: 3, expectedCrystals: 60, expectedTickets: 2, purchasedCrystals: 170 })).toEqual({ total: 7, fromCrystals: 2, leftover: 10 }); });
  it("성공률 0과 100%", () => { expect(rerollEstimate({ kind: "limited-character", draws: 0, minutesPerRun: 30 }).expectedMinutes).toBe(Infinity); const r = rerollEstimate({ kind: "limited-character", draws: 100, minutesPerRun: 30 }); expect(r.expectedMinutes).toBeCloseTo(30, 6); expect(r.runsFor90).toBe(1); });
  it("초보자 공연은 공개된 값만 담고 목표를 1개로 제한한다", () => {
    const r = gachaRules.beginner;
    expect([r.base, r.consolidated, r.softStart, r.pity, r.crystalsPerDraw * r.pity]).toEqual([0.008, 0.024, null, 50, 6400]);
    expect(validateGachaInput({ kind: "beginner", pity: 0, draws: 50, target: 2 })).toContain("1개만");
  });
});
