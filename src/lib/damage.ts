/**
 * 커뮤니티 공식(hakugincalc, "Silver Palace Data Mechanics" v3.0 인용). 공식 발표 공식이 아니다.
 * 방어 계수 = (공격자 Lv×10+200) / ((공격자 Lv×10+200) + 방어력×(1-방어 무시))
 */
export interface DamageInput {
  attackerLevel: number; atk: number; atkBonus: number; flatAtk: number;
  critRate: number; critDamage: number; damageBonus: number; amplify: number;
  targetDefense: number; defenseIgnore: number; resistance: number; penetration: number;
  /** 그로기 배율. 1 = 그로기 아님 */
  stunMultiplier: number;
  /** 공명 피해는 방어력을 무시하고 별도의 치명타 능력치를 쓴다 */
  resonance: boolean;
}
export interface Hit { label: string; multiplier: number; count: number }

export const defenseFactor = (level: number, defense: number, ignore: number) => {
  const base = level * 10 + 200;
  return base / (base + Math.max(0, defense) * (1 - Math.min(1, Math.max(0, ignore))));
};
export const totalAttack = (i: Pick<DamageInput, "atk" | "atkBonus" | "flatAtk">) => i.atk * (1 + i.atkBonus) + i.flatAtk;

export function hitDamage(i: DamageInput, multiplier: number) {
  const cr = Math.min(1, Math.max(0, i.critRate));
  const base =
    totalAttack(i) * multiplier * (1 + i.damageBonus) * (1 + i.amplify) *
    Math.max(0, 1 + i.penetration - i.resistance) *
    (i.resonance ? 1 : defenseFactor(i.attackerLevel, i.targetDefense, i.defenseIgnore)) * i.stunMultiplier;
  return { normal: base, crit: base * (1 + i.critDamage), expected: base * (1 + cr * i.critDamage) };
}

export function rotationDamage(i: DamageInput, hits: Hit[], seconds: number | null) {
  const rows = hits.map((h) => ({ ...h, expected: hitDamage(i, h.multiplier).expected * h.count }));
  const dpr = rows.reduce((s, r) => s + r.expected, 0);
  return { rows, dpr, dps: seconds && seconds > 0 ? dpr / seconds : null };
}

/** 능력치 하나를 올렸을 때 기대 피해 증가율 */
export function marginalGains(i: DamageInput) {
  const now = hitDamage(i, 1).expected;
  const gain = (patch: Partial<DamageInput>) => (now > 0 ? hitDamage({ ...i, ...patch }, 1).expected / now - 1 : 0);
  return [
    { label: "공격력 +10%", gain: gain({ atkBonus: i.atkBonus + 0.1 }) },
    { label: "치명타 확률 +10%p", gain: gain({ critRate: i.critRate + 0.1 }) },
    { label: "치명타 피해 +20%p", gain: gain({ critDamage: i.critDamage + 0.2 }) },
    { label: "피해 증가 +10%p", gain: gain({ damageBonus: i.damageBonus + 0.1 }) },
    { label: "내성 관통 +10%p", gain: gain({ penetration: i.penetration + 0.1 }) },
  ].sort((a, b) => b.gain - a.gain);
}
