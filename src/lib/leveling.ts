import { ev } from "@/data/sources";

/** 자료로 확인되는 누적 경계만 제공한다. 그 사이 레벨은 null로 둔다. */
export const expMilestones: Record<number, number> = { 1: 0, 60: 1978900, 70: 3136400, 80: 4771400 };
/** 자료의 합계(1→80 1,145,140, 60→80 670,200, 70→80 392,400)에서 얻은 누적 온스 */
export const ounceMilestones: Record<number, number> = { 1: 0, 60: 474940, 70: 752740, 80: 1145140 };
export const books = [
  { name: "The Science of All Things: Volume IV", exp: 20000 }, { name: "Volume III", exp: 10000 }, { name: "Volume II", exp: 5000 }, { name: "Volume I", exp: 2000 },
];
/** 잠재 능력 돌파 온스. key = 돌파 후 레벨 상한 */
export const breakCosts: { from: number; to: number; ounce: number }[] = [
  { from: 20, to: 30, ounce: 6000 }, { from: 30, to: 40, ounce: 18000 }, { from: 40, to: 50, ounce: 30000 }, { from: 50, to: 60, ounce: 60000 }, { from: 60, to: 70, ounce: 96000 }, { from: 70, to: 80, ounce: 144000 },
];
export const MOTIVE_1_TO_80_OUNCE = 236000;
export const levelingEvidence = ev("verified", ["tooltip-leveling", "spinfo-ascension", "spb-progression"], "1→80 합계와 60→80, 70→80 구간이 서로 맞아떨어지는 것을 확인했습니다. 60 미만 세부 구간은 자료가 없습니다.");

export interface LevelPlan { exp: number | null; levelOunce: number | null; breakOunce: number; totalOunce: number | null; books: number | null; breaks: number }
export function planLevels(from: number, to: number): LevelPlan {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to > 80 || to < from) throw new RangeError("레벨은 1~80 사이여야 하며 목표가 현재보다 낮을 수 없습니다.");
  // 현재 레벨이 상한에 걸려 있으면 돌파가 필요하다. 목표 레벨 자체의 돌파는 포함하지 않는다.
  const needed = breakCosts.filter((b) => b.from >= from && b.from < to);
  const breakOunce = needed.reduce((s, b) => s + b.ounce, 0);
  const a = expMilestones[from];
  const b = expMilestones[to];
  const exp = from === to ? 0 : a === undefined || b === undefined ? null : b - a;
  const levelOunce = exp === null ? null : from === to ? 0 : ounceMilestones[to]! - ounceMilestones[from]!;
  return { exp, levelOunce, breakOunce, totalOunce: levelOunce === null ? null : levelOunce + breakOunce, books: exp === null ? null : Math.ceil(exp / 20000), breaks: needed.length };
}
