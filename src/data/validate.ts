import { z } from "zod";
import * as S from "@/types/schema";
import { banners, codes, freeRewards } from "./banners";
import { characters } from "./characters";
import { checklistItems } from "./checklist";
import { equipmentSets } from "./equipment";
import { guides } from "./guides";
import { motives } from "./motives";
import { sources } from "./sources";
import { rotations, teams } from "./teams";
import { tierLists } from "./tiers";
import { updates } from "./updates";
import { districts, enemies, pois } from "./world";

/** 스키마와 상호 참조를 모두 검사해 문제 목록을 돌려준다. 빈 배열이면 정상. */
export function validateData(): string[] {
  const out: string[] = [];
  const check = (name: string, schema: z.ZodType, rows: readonly unknown[]) => {
    const r = z.array(schema).safeParse(rows);
    if (!r.success) for (const i of r.error.issues) out.push(`${name}[${i.path.join(".")}]: ${i.message}`);
  };
  check("sources", S.sourceSchema, sources); check("characters", S.characterSchema, characters); check("motives", S.motiveSchema, motives);
  check("equipment", S.equipmentSetSchema, equipmentSets); check("banners", S.bannerSchema, banners); check("teams", S.teamSchema, teams);
  check("rotations", S.rotationSchema, rotations); check("enemies", S.enemySchema, enemies); check("districts", S.districtSchema, districts);
  check("pois", S.poiSchema, pois); check("tiers", S.tierListSchema, tierLists); check("updates", S.updateSchema, updates);

  const unique = (name: string, ids: string[]) => { const seen = new Set<string>(); for (const id of ids) { if (seen.has(id)) out.push(`${name}: 중복 id ${id}`); seen.add(id); } return seen; };
  const src = unique("sources", sources.map((s) => s.id));
  const ch = unique("characters", characters.map((s) => s.id));
  const mo = unique("motives", motives.map((s) => s.id));
  const eq = unique("equipment", equipmentSets.map((s) => s.id));
  const rot = unique("rotations", rotations.map((s) => s.id));
  const di = unique("districts", districts.map((s) => s.id));
  unique("teams", teams.map((s) => s.id)); unique("banners", banners.map((s) => s.id)); unique("pois", pois.map((s) => s.id)); unique("enemies", enemies.map((s) => s.id)); unique("guides", guides.map((s) => s.slug)); unique("checklist", checklistItems.map((s) => s.id));

  const ref = (set: Set<string>, id: string, where: string) => { if (!set.has(id)) out.push(`${where}: 없는 id ${id}`); };
  for (const c of characters) {
    for (const m of [...c.motives.best, ...c.motives.budget]) {
      ref(mo, m.id, `${c.id}.motives`);
      const motive = motives.find((x) => x.id === m.id);
      if (motive?.identity && c.identity && motive.identity !== c.identity) out.push(`${c.id}: 클래스가 다른 동기 ${m.id}`);
    }
    for (const s of c.equipment.sets) ref(eq, s.id, `${c.id}.equipment`);
    for (const t of c.teammates) ref(ch, t.id, `${c.id}.teammates`);
  }
  for (const m of motives) if (m.signatureOf) ref(ch, m.signatureOf, m.id);
  for (const b of banners) { for (const id of [...b.featured, ...b.rateUp4]) ref(ch, id, b.id); for (const id of b.featuredMotives) ref(mo, id, b.id); if (b.startLocal && b.endLocal && b.startLocal >= b.endLocal) out.push(`${b.id}: 종료가 시작보다 빠름`); }
  for (const t of teams) { for (const id of t.members) ref(ch, id, t.id); if (new Set(t.members).size !== 4) out.push(`${t.id}: 중복 캐릭터`); if (!t.members.includes(t.lead)) out.push(`${t.id}: 중심 캐릭터가 파티에 없음`); if (t.rotationId) ref(rot, t.rotationId, t.id); }
  for (const r of rotations) for (const s of r.steps) ref(ch, s.characterId, r.id);
  for (const l of tierLists) { unique(`tier:${l.id}`, l.entries.map((e) => e.characterId)); for (const e of l.entries) ref(ch, e.characterId, l.id); }
  for (const p of pois) ref(di, p.districtId, p.id);

  // 모든 근거 객체의 출처 id가 존재해야 한다.
  const walk = (v: unknown, path: string) => {
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      if ("checkedAt" in o && Array.isArray(o.sources)) {
        for (const id of o.sources as string[]) ref(src, id, path);
        if (o.status === "verified" && o.sources.length < 2) out.push(`${path}: 교차 확인인데 출처가 1개`);
      } else for (const [k, x] of Object.entries(o)) walk(x, `${path}.${k}`);
    }
  };
  walk({ characters, motives, equipmentSets, banners, codes, freeRewards, teams, rotations, enemies, districts, pois, tierLists, updates, guides }, "data");
  return out;
}
