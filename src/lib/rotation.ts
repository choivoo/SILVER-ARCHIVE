import { z } from "zod";
import { josa } from "@/lib/utils";
import { characterById } from "@/data/characters";
import { rotations } from "@/data/teams";
import { rotationStepSchema, type RotationStep } from "@/types/schema";

export const DEFAULT_STEP_SECONDS = 2;
export interface TimedStep extends RotationStep { start: number; end: number; assumed: boolean }

export function timeline(steps: RotationStep[]): { steps: TimedStep[]; total: number; hasAssumed: boolean } {
  let t = 0;
  const timed = steps.map((s) => {
    const d = s.duration ?? DEFAULT_STEP_SECONDS;
    const r = { ...s, start: t, end: t + d, assumed: s.duration === null };
    t += d;
    return r;
  });
  return { steps: timed, total: t, hasAssumed: timed.some((s) => s.assumed) };
}

export interface Issue { kind: "buff" | "resource" | "cooldown" | "switch" | "sustain" | "timing"; step: number | null; text: string }

/** 입력된 값만으로 판정한다. 값이 비어 있으면 그 검사는 건너뛴다. */
export function findIssues(steps: RotationStep[], startResource = 0): Issue[] {
  const issues: Issue[] = [];
  const { steps: timed, total, hasAssumed } = timeline(steps);
  const lastBuff = new Map<string, { end: number; step: number }>();
  const lastUse = new Map<string, number>();
  let resource = startResource;
  const tracksResource = steps.some((s) => s.resourceCost !== null || s.resourceGain !== null);

  timed.forEach((s, i) => {
    const name = characterById.get(s.characterId)?.nameKo ?? s.characterId;
    if (s.cooldown !== null) {
      const key = `${s.characterId}:${s.action}`;
      const prev = lastUse.get(key);
      if (prev !== undefined && s.start - prev < s.cooldown) issues.push({ kind: "cooldown", step: i, text: `${name}의 같은 동작이 ${(s.start - prev).toFixed(1)}초 만에 다시 나옵니다. 재사용 대기시간 ${s.cooldown}초보다 짧습니다.` });
      lastUse.set(key, s.start);
    }
    if (tracksResource) {
      if (s.resourceCost !== null && s.resourceCost > resource) issues.push({ kind: "resource", step: i, text: `${name}의 자원이 부족합니다. 필요 ${s.resourceCost}, 보유 ${resource}.` });
      resource = Math.max(0, resource - (s.resourceCost ?? 0)) + (s.resourceGain ?? 0);
    }
    if (s.buffName && s.buffDuration !== null) lastBuff.set(s.buffName, { end: s.end + s.buffDuration, step: i });
  });
  for (const [buff, { end, step }] of lastBuff) if (end < total) issues.push({ kind: "buff", step, text: `‘${buff}’ 버프가 사이클이 끝나기 ${(total - end).toFixed(1)}초 전에 사라집니다. 더 늦게 쓰거나 중간에 갱신하세요.` });

  for (let i = 1; i < steps.length - 1; i++) {
    const a = steps[i - 1]!, b = steps[i]!, c = steps[i + 1]!;
    if (a.characterId === c.characterId && b.characterId !== a.characterId && (b.action === "basic" || b.action === "switch" || b.action === "wait")) {
      issues.push({ kind: "switch", step: i, text: `${josa(characterById.get(b.characterId)?.nameKo ?? b.characterId, "으로", "로")} 바꿨다가 바로 돌아옵니다. 얻는 것이 없다면 생략하세요.` });
    }
  }
  const ids = [...new Set(steps.map((s) => s.characterId))];
  if (ids.length > 1 && !ids.some((id) => characterById.get(id)?.role === "sustain")) issues.push({ kind: "sustain", step: null, text: "사이클에 생존 담당이 없습니다. 피격 시 복구 수단을 정해 두세요." });
  if (hasAssumed) issues.push({ kind: "timing", step: null, text: `시간이 비어 있는 동작은 ${DEFAULT_STEP_SECONDS}초로 가정했습니다. 직접 잰 값을 넣으면 판정이 정확해집니다.` });
  return issues;
}

const phase: Record<string, number> = { sustain: 0, support: 1, breaker: 2, dps: 3 };

/** 버프는 딜러 직전으로, 짧은 버프일수록 뒤로 옮긴다. 캐릭터 내부의 순서는 바꾸지 않는다. */
export function optimizeRotation(steps: RotationStep[]): RotationStep[] {
  const order: string[] = [];
  const groups = new Map<string, RotationStep[]>();
  for (const s of steps) {
    if (!groups.has(s.characterId)) { groups.set(s.characterId, []); order.push(s.characterId); }
    groups.get(s.characterId)!.push(s);
  }
  const shortest = (id: string) => Math.min(...groups.get(id)!.map((s) => s.buffDuration ?? 999));
  return [...order]
    .sort((a, b) => {
      const pa = phase[characterById.get(a)?.role ?? "dps"]!, pb = phase[characterById.get(b)?.role ?? "dps"]!;
      return pa - pb || shortest(b) - shortest(a) || order.indexOf(a) - order.indexOf(b);
    })
    .flatMap((id) => groups.get(id)!);
}

/** 파티에서 기본 사이클을 만든다. 등록된 캐릭터 사이클이 있으면 그 순서를 쓴다. */
export function generateRotation(ids: string[]): RotationStep[] {
  const blank = { duration: null, resourceCost: null, resourceGain: null, buffName: null, buffDuration: null, cooldown: null };
  const members = ids.map((id) => characterById.get(id)).filter((c) => !!c);
  const main = members.find((m) => m.role === "dps");
  const steps = members.flatMap((m): RotationStep[] => {
    const own = rotations.find((r) => r.characterId === m.id && r.level === "beginner");
    if (own) return own.steps.filter((s) => s.characterId === m.id);
    if (m.role === "dps" && m !== main) return [{ characterId: m.id, action: "skill", note: "보조 딜러: 주력기만 쓰고 빠집니다.", ...blank }];
    if (m.role === "dps") return (["assault", "basic", "skill", "ultimate"] as const).map((action) => ({ characterId: m.id, action, note: action === "ultimate" ? "차는 대로 사용합니다." : "", ...blank }));
    const note = m.role === "breaker" ? "그로기를 쌓습니다." : m.role === "support" ? "버프를 겁니다." : "보호막이나 회복을 넣습니다.";
    return [{ characterId: m.id, action: "skill", note, ...blank }, { characterId: m.id, action: "ultimate", note: "차 있으면 사용합니다.", ...blank }];
  });
  const ordered = optimizeRotation(steps);
  const firstDps = ordered.findIndex((s) => s.characterId === main?.id);
  if (main && firstDps > 0 && members.some((m) => m.role === "breaker")) ordered.splice(firstDps, 0, { characterId: main.id, action: "execution", note: "그로기가 열렸다면 처형으로 시작합니다.", ...blank });
  return ordered;
}

export const sharedRotationSchema = z.array(rotationStepSchema).max(40);
export const encodeRotation = (steps: RotationStep[]) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(steps)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export function decodeRotation(value: string | null): RotationStep[] | null {
  if (!value || value.length > 20000) return null;
  try {
    const bytes = Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const parsed = sharedRotationSchema.safeParse(JSON.parse(new TextDecoder().decode(bytes)));
    return parsed.success && parsed.data.every((s) => characterById.has(s.characterId)) ? parsed.data : null;
  } catch {
    return null;
  }
}
