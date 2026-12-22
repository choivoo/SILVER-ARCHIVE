import { characterById, characters } from "@/data/characters";
import { enemyById } from "@/data/world";
import { teams } from "@/data/teams";
import { attributeLabel, roleLabel } from "@/data/terms";
import { josa } from "@/lib/utils";
import type { Character, InvestmentTier, Playstyle, Role, Team } from "@/types/schema";

export type Verdict = "good" | "ok" | "warn";
export interface Finding { topic: string; verdict: Verdict; text: string }

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
export const findKnownTeam = (ids: string[]): Team | undefined => teams.find((t) => sameSet(t.members, ids));

/** 근거를 문장으로 설명하는 정성 분석. 점수나 퍼센트를 만들지 않는다. */
export function analyzeTeam(ids: string[]): Finding[] {
  const members = ids.map((id) => characterById.get(id)).filter((c): c is Character => !!c);
  if (members.length === 0) return [];
  const out: Finding[] = [];
  const by = (r: Role) => members.filter((m) => m.role === r);
  const names = (l: Character[]) => l.map((m) => m.nameKo).join(", ");

  const known = findKnownTeam(ids);
  if (known) out.push({ topic: "알려진 편성", verdict: "good", text: `‘${known.nameKo}’ 편성과 같습니다. ${known.origin === "in-game" ? "게임이 추천하는" : "커뮤니티가 추천하는"} 구성입니다.` });
  if (members.length < 4) out.push({ topic: "인원", verdict: "warn", text: `빈자리가 ${4 - members.length}칸 있습니다.` });

  const missing = (["dps", "breaker", "support", "sustain"] as Role[]).filter((r) => by(r).length === 0);
  out.push(missing.length === 0
    ? { topic: "역할", verdict: "good", text: "딜러·제압·서포터·생존이 모두 있습니다." }
    : { topic: "역할", verdict: missing.includes("dps") ? "warn" : "ok", text: `${missing.map((r) => roleLabel[r]).join(", ")} 자리가 비어 있습니다.` });

  const sustain = by("sustain");
  out.push(sustain.length ? { topic: "생존", verdict: "good", text: `${josa(names(sustain), "이", "가")} 생존을 맡습니다.` } : { topic: "생존", verdict: "warn", text: "회복이나 보호막이 없습니다. 회피와 패링 실수가 곧바로 손실로 이어집니다." });

  const dps = by("dps");
  if (dps.length > 1) out.push({ topic: "딜러", verdict: "ok", text: `딜러가 ${dps.length}명입니다. 필드 시간을 나눠 써야 하므로 투자도 분산됩니다.` });
  for (const d of dps) {
    const same = members.filter((m) => m.id !== d.id && m.attribute === d.attribute);
    if (same.length) out.push({ topic: "속성 공명", verdict: "good", text: `${josa(names([d, ...same]), "이", "가")} ${attributeLabel[d.attribute].ko} 게이지를 함께 채워 ‘${attributeLabel[d.attribute].resonance}’가 자주 발동합니다.` });
    const pals = d.teammates.filter((t) => ids.includes(t.id));
    if (pals.length) out.push({ topic: `${d.nameKo} 시너지`, verdict: "good", text: pals.map((p) => `${characterById.get(p.id)!.nameKo}: ${p.reason}`).join(" · ") });
  }
  const lead = dps[0];
  if (lead) {
    const clash = members.filter((m) => m.id !== lead.id && m.role !== "sustain" && m.playstyle !== "universal" && m.playstyle !== lead.playstyle);
    if (clash.length) out.push({ topic: "버프 방향", verdict: "ok", text: `${josa(lead.nameKo, "은", "는")} ${lead.playstyle === "skill" ? "스킬" : "공명"} 중심인데 ${josa(names(clash), "은", "는")} 다른 방식입니다. 버프 일부가 낭비될 수 있습니다.` });
    if (lead.motiveDependency === "medium" || lead.motiveDependency === "high") out.push({ topic: "장비 의존", verdict: "ok", text: `${josa(lead.nameKo, "은", "는")} 동기 영향이 있는 편입니다. 4성 대안부터 준비하세요.` });
  }
  const notYet = members.filter((m) => m.availability === "upcoming");
  if (notYet.length) out.push({ topic: "출시 전", verdict: "warn", text: `${josa(names(notYet), "은", "는")} 아직 얻을 수 없습니다.` });
  return out;
}

export interface RecommendInput { owned: string[]; ownedMotives: string[]; lead: string | null; playstyle: Playstyle | "any"; investment: InvestmentTier; enemyId: string | null }
export interface RecommendResult { members: string[]; reasons: string[]; known: Team | undefined }

function evaluate(ids: string[], i: RecommendInput): { score: number; reasons: string[]; known: Team | undefined } {
  const members = ids.map((id) => characterById.get(id)!);
  const reasons: string[] = [];
  let score = 0;
  const roles = new Set(members.map((m) => m.role));
  score += roles.size * 10;
  if (roles.size === 4) reasons.push("딜러·제압·서포터·생존을 모두 갖췄습니다.");
  if (!roles.has("sustain")) { score -= 6; reasons.push("생존 담당이 없어 난도가 높습니다."); }
  const dps = members.filter((m) => m.role === "dps");
  if (dps.length > 1) score -= 6;
  const lead = members.find((m) => m.id === i.lead) ?? dps[0];
  const known = findKnownTeam(ids);
  if (known) { score += 14; reasons.push(`‘${known.nameKo}’로 알려진 검토된 편성입니다.`); }
  if (lead) {
    const pals = lead.teammates.filter((t) => ids.includes(t.id));
    score += pals.length * 6;
    if (pals.length) reasons.push(`${josa(lead.nameKo, "과", "와")} 맞는 동료: ${pals.map((p) => characterById.get(p.id)!.nameKo).join(", ")}`);
    if (i.playstyle !== "any" && lead.playstyle === i.playstyle) score += 5;
    const same = members.filter((m) => m.id !== lead.id && m.attribute === lead.attribute).length;
    score += same * 3;
    if (same) reasons.push(`${attributeLabel[lead.attribute].ko} 속성 ${same + 1}명이 공명 게이지를 함께 채웁니다.`);
    if (lead.motives.best.some((m) => i.ownedMotives.includes(m.id))) { score += 4; reasons.push(`${lead.nameKo}의 추천 동기를 보유하고 있습니다.`); }
    if (lead.id === "cinderella") score += 4; // 순위표 합의: 종합 S 딜러
  }
  const enemy = i.enemyId ? enemyById.get(i.enemyId) : undefined;
  if (enemy?.resistAttribute) {
    const bad = members.filter((m) => (m.role === "dps" || m.role === "breaker") && m.attribute === enemy.resistAttribute);
    score -= bad.reduce((s, m) => s + (m.role === "dps" ? 14 : 6), 0);
    reasons.push(bad.length ? `${bad.map((m) => m.nameKo).join(", ")}의 피해가 보스 내성에 막힙니다.` : "공격 담당이 보스의 내성 속성에 걸리지 않습니다.");
  }
  if (i.investment === "f2p" || i.investment === "low") {
    const heavy = members.filter((m) => m.motiveDependency === "medium" || m.motiveDependency === "high").length;
    score -= heavy * 2;
  }
  for (const m of members) if (["tinsley", "gratia", "cynthia-ii"].includes(m.id)) score += 3; // 순위표 합의: 종합 S
  return { score, reasons, known };
}

export function recommendTeams(i: RecommendInput, limit = 5): RecommendResult[] {
  const pool = [...new Set(i.owned)].filter((id) => characterById.get(id)?.availability === "playable");
  const lead = i.lead && pool.includes(i.lead) ? i.lead : null;
  if (i.lead && !lead) return [];
  const results: (RecommendResult & { score: number })[] = [];
  const n = pool.length;
  for (let a = 0; a < n - 3; a++) for (let b = a + 1; b < n - 2; b++) for (let c = b + 1; c < n - 1; c++) for (let d = c + 1; d < n; d++) {
    const ids = [pool[a]!, pool[b]!, pool[c]!, pool[d]!];
    if (lead && !ids.includes(lead)) continue;
    const dps = ids.filter((id) => characterById.get(id)!.role === "dps");
    if (!lead && dps.length === 0) continue;
    if (i.playstyle !== "any") {
      const main = characterById.get(lead ?? dps[0]!)!;
      if (main.playstyle !== i.playstyle && main.playstyle !== "universal") continue;
    }
    const r = evaluate(ids, i);
    const order = (id: string) => (id === lead ? -1 : ["dps", "breaker", "support", "sustain"].indexOf(characterById.get(id)!.role));
    results.push({ members: [...ids].sort((x, y) => order(x) - order(y)), ...r });
  }
  return results.sort((x, y) => y.score - x.score || x.members.join().localeCompare(y.members.join())).slice(0, limit).map(({ members, reasons, known }) => ({ members, reasons, known }));
}

export const encodeTeam = (ids: (string | null)[]) => ids.map((x) => x ?? "").join(".");
export function decodeTeam(value: string | null | undefined): (string | null)[] {
  const seen = new Set<string>();
  const parts = (value ?? "").slice(0, 200).split(".").slice(0, 4).map((x) => {
    if (!characterById.has(x) || seen.has(x)) return null;
    seen.add(x);
    return x;
  });
  while (parts.length < 4) parts.push(null);
  return parts;
}
export const allCharacterIds = characters.map((c) => c.id);
