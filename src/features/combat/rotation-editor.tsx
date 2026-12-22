"use client";
import { ArrowDown, ArrowUp, Pause, Play, Plus, RotateCcw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Emblem } from "@/components/emblem";
import { Notice, Section } from "@/components/page";
import { Button } from "@/components/ui/button";
import { Field, SelectField } from "@/components/ui/fields";
import { characterById, playable } from "@/data/characters";
import { rotations, teams } from "@/data/teams";
import { actionLabel, attributeLabel } from "@/data/terms";
import { TeamSlots } from "@/features/teams/slots";
import { ShareButton } from "@/features/user-buttons";
import { decodeRotation, encodeRotation, findIssues, generateRotation, optimizeRotation, timeline } from "@/lib/rotation";
import { useMounted, useQuery, useUserData } from "@/lib/storage";
import { decodeTeam } from "@/lib/team";
import { cn } from "@/lib/utils";
import type { Action, RotationStep } from "@/types/schema";

const blank = (characterId: string): RotationStep => ({ characterId, action: "skill", duration: null, resourceCost: null, resourceGain: null, buffName: null, buffDuration: null, cooldown: null, note: "" });
const nm = (id: string) => characterById.get(id)?.nameKo ?? id;
const MAX = 40;

function Lanes({ steps, at }: { steps: RotationStep[]; at?: number }) {
  const { steps: timed, total } = timeline(steps);
  const ids = [...new Set(steps.map((s) => s.characterId))];
  if (!total) return null;
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="타임라인">
      <div className="relative space-y-1.5" style={{ minWidth: Math.max(280, total * 22) }}>
        {ids.map((id) => (
          <div key={id} className="grid grid-cols-[5rem_1fr] items-center gap-2">
            <span className="truncate text-sm">{nm(id)}</span>
            <div className="relative h-9 rounded-[3px] bg-panel">
              {timed.map((s, i) => s.characterId === id && (
                <span key={i} title={`${i + 1}. ${actionLabel[s.action]} ${s.start.toFixed(1)}~${s.end.toFixed(1)}초${s.assumed ? " (가정)" : ""}`} className={cn("absolute inset-y-1 grid place-items-center overflow-hidden rounded-[2px] text-xs font-bold text-ink", s.assumed && "opacity-75")}
                  style={{ left: `${(s.start / total) * 100}%`, width: `calc(${((s.end - s.start) / total) * 100}% - 2px)`, background: attributeLabel[characterById.get(id)!.attribute].color }}>{i + 1}</span>
              ))}
              {at !== undefined && <span aria-hidden className="absolute inset-y-0 w-0.5 bg-text" style={{ left: `${Math.min(100, (at / total) * 100)}%` }} />}
            </div>
          </div>
        ))}
        <div className="grid grid-cols-[5rem_1fr] gap-2 text-xs text-muted"><span /><span className="flex justify-between"><span>0초</span><span>{total.toFixed(1)}초</span></span></div>
      </div>
    </div>
  );
}

function Player({ steps }: { steps: RotationStep[] }) {
  const { steps: timed, total } = useMemo(() => timeline(steps), [steps]);
  const [at, setAt] = useState(0);
  const [on, setOn] = useState(false);
  const [speed, setSpeed] = useState<"0.5" | "1" | "2">("1");
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setAt((v) => Math.min(total, v + 0.1 * Number(speed))), 100);
    return () => clearInterval(t);
  }, [on, speed, total]);
  const ended = at >= total;
  const running = on && !ended;
  const i = timed.findIndex((s) => at < s.end);
  const cur = i < 0 ? undefined : timed[i];
  return (
    <div className="card p-5">
      <div className="mb-5 flex min-h-20 items-center gap-4" aria-live={running ? "polite" : "off"}>
        {cur ? <><Emblem character={characterById.get(cur.characterId)!} className="w-16 shrink-0" /><div><p className="text-xl font-semibold">{nm(cur.characterId)} {actionLabel[cur.action]}</p><p className="text-text/85">{cur.note || `${i + 1}번째 동작`}</p>{timed[i + 1] && <p className="text-sm text-muted">다음: {nm(timed[i + 1]!.characterId)} {actionLabel[timed[i + 1]!.action]}</p>}</div></> : <p className="text-xl font-semibold">사이클 끝. 처음부터 반복하세요.</p>}
      </div>
      <Lanes steps={steps} at={at} />
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <Button variant="primary" onClick={() => { if (ended) { setAt(0); setOn(true); } else setOn(!on); }}>{running ? <Pause size={17} /> : <Play size={17} />}{running ? "멈춤" : ended ? "다시 재생" : "재생"}</Button>
        <Button onClick={() => { setOn(false); setAt(0); }}><RotateCcw size={17} />처음으로</Button>
        <div className="w-28"><SelectField label="속도" value={speed} onChange={setSpeed} options={[{ value: "0.5", label: "0.5배" }, { value: "1", label: "1배" }, { value: "2", label: "2배" }]} /></div>
        <label className="min-w-40 flex-1 text-sm text-silver">위치 {at.toFixed(1)}초<input type="range" min={0} max={total} step={0.1} value={at} onChange={(e) => { setOn(false); setAt(Number(e.target.value)); }} className="block h-11 w-full accent-gold" /></label>
      </div>
    </div>
  );
}

function Opt({ label, value, max, onChange }: { label: string; value: number | null; max: number; onChange: (v: number | null) => void }) {
  return <Field label={label}>{(id) => <input id={id} type="number" inputMode="decimal" min={0} max={max} step="any" className="field" placeholder="모름" value={value ?? ""} onChange={(e) => { const t = e.target.value; const v = Number(t); if (t === "") onChange(null); else if (Number.isFinite(v) && v >= 0 && v <= max) onChange(v); }} />}</Field>;
}

function CompareRotations() {
  const pairs = [...new Set(rotations.map((r) => r.characterId))].filter((c) => ["beginner", "advanced"].every((l) => rotations.some((r) => r.characterId === c && r.level === l)));
  const [who, setWho] = useState(pairs[0] ?? "");
  const get = (l: string) => rotations.find((r) => r.characterId === who && r.level === l)!;
  if (!pairs.length) return <p className="text-muted">비교할 사이클이 아직 없습니다.</p>;
  return (
    <>
      <div className="mb-4 max-w-xs"><SelectField label="캐릭터" value={who} onChange={setWho} options={pairs.map((id) => ({ value: id, label: nm(id) }))} /></div>
      <div className="grid gap-4 lg:grid-cols-2">{(["beginner", "advanced"] as const).map((l) => { const r = get(l); return <div key={l} className="card min-w-0 p-5"><h3 className="text-lg font-semibold">{l === "beginner" ? "입문" : "숙련"}</h3><p className="mb-3 text-sm text-muted">동작 {r.steps.length}개 · 교체 {r.steps.filter((s, i) => i > 0 && s.characterId !== r.steps[i - 1]!.characterId).length}회</p><Lanes steps={r.steps} /><ol className="mt-4 list-decimal space-y-1 pl-5 marker:text-gold">{r.steps.map((s, i) => <li key={i}>{nm(s.characterId)} {actionLabel[s.action]} <span className="text-sm text-muted">{s.note}</span></li>)}</ol><p className="mt-3 text-sm">{r.recovery}</p></div>; })}</div>
      <p className="mt-3 text-sm text-muted">막대 길이는 동작마다 2초로 가정한 것입니다. 실제 시간 비교는 실측 자료가 나온 뒤에 가능합니다.</p>
    </>
  );
}

export function RotationEditor() {
  const query = useQuery();
  const mounted = useMounted();
  const { data, update } = useUserData();
  const [draft, setDraft] = useState<RotationStep[] | null>(null);
  const [slotDraft, setSlots] = useState<(string | null)[] | null>(null);
  const [saved, setSaved] = useState(false);
  const shared = decodeRotation(query.get("r"));
  const teamOf = query.get("team");
  const fromTeam = query.get("t") ? decodeTeam(query.get("t")) : teamOf ? decodeTeam(teams.find((t) => t.lead === teamOf)?.members.join(".") ?? teams.find((t) => t.members.includes(teamOf))?.members.join(".") ?? teamOf) : null;
  const slots = slotDraft ?? fromTeam ?? decodeTeam("cinderella.tinsley.argos.gratia");
  const ids = slots.filter((x): x is string => !!x);
  const steps = draft ?? shared ?? (fromTeam ? generateRotation(ids) : mounted && data.rotation.length ? data.rotation : generateRotation(ids));
  const set = (s: RotationStep[]) => { setDraft(s); setSaved(false); };
  const patch = (i: number, p: Partial<RotationStep>) => set(steps.map((s, k) => (k === i ? { ...s, ...p } : s)));
  const move = (i: number, d: number) => { const n = [...steps]; [n[i], n[i + d]] = [n[i + d]!, n[i]!]; set(n); };
  const issues = findIssues(steps);
  const better = optimizeRotation(steps);
  const changed = JSON.stringify(better) !== JSON.stringify(steps);
  if (!mounted) return <div className="skeleton h-96" aria-label="불러오는 중" />;
  return (
    <>
      {query.get("r") && !shared && <div className="mb-4"><Notice tone="warn">공유 링크를 읽지 못했습니다. 주소가 잘렸는지 확인하세요. 아래에는 기본 사이클을 보여 줍니다.</Notice></div>}
      <Section title="1. 파티에서 만들기" id="gen" className="mt-0">
        <TeamSlots slots={slots} onChange={setSlots} />
        <Button className="mt-3" variant="primary" disabled={!ids.length} onClick={() => set(generateRotation(ids))}>이 파티로 초안 만들기</Button>
        <p className="mt-2 text-sm text-muted">등록된 캐릭터 사이클과 역할 순서로 초안을 만듭니다. 실측 최적값은 아닙니다.</p>
      </Section>
      <Section title="2. 재생" id="play">{steps.length ? <Player key={steps.length} steps={steps} /> : <p className="text-muted">동작을 추가하세요.</p>}</Section>
      <Section title="3. 동작 편집" id="edit" action={<span className="text-muted">{steps.length}/{MAX}</span>}>
        <ol className="space-y-3">{steps.map((s, i) => (
          <li key={i} className="card p-3">
            <div className="grid items-end gap-3 sm:grid-cols-[2rem_1fr_1fr_7rem_auto]">
              <span className="self-center font-display text-2xl text-gold">{i + 1}</span>
              <SelectField label="캐릭터" value={s.characterId} onChange={(characterId) => patch(i, { characterId })} options={(playable.some((c) => c.id === s.characterId) ? playable : [...playable, characterById.get(s.characterId)!]).map((c) => ({ value: c.id, label: c.nameKo }))} />
              <SelectField label="동작" value={s.action} onChange={(action) => patch(i, { action })} options={(Object.entries(actionLabel) as [Action, string][]).map(([value, label]) => ({ value, label }))} />
              <Opt label="시간 (초)" value={s.duration} max={120} onChange={(duration) => patch(i, { duration })} />
              <div className="flex">
                <Button size="icon" variant="ghost" aria-label={`${i + 1}번 위로`} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={17} /></Button>
                <Button size="icon" variant="ghost" aria-label={`${i + 1}번 아래로`} disabled={i === steps.length - 1} onClick={() => move(i, 1)}><ArrowDown size={17} /></Button>
                <Button size="icon" variant="ghost" aria-label={`${i + 1}번 삭제`} onClick={() => set(steps.filter((_, k) => k !== i))}><Trash2 size={17} /></Button>
              </div>
            </div>
            <details className="mt-1"><summary className="inline-flex min-h-11 items-center text-sm text-gold">버프·자원·메모{s.note && <span className="ml-2 text-muted">{s.note}</span>}</summary>
              <div className="grid gap-3 sm:grid-cols-3">
                <Field label="버프 이름">{(id) => <input id={id} className="field" maxLength={60} value={s.buffName ?? ""} onChange={(e) => patch(i, { buffName: e.target.value || null })} />}</Field>
                <Opt label="버프 지속 (초)" value={s.buffDuration} max={300} onChange={(buffDuration) => patch(i, { buffDuration })} />
                <Opt label="재사용 대기 (초)" value={s.cooldown} max={300} onChange={(cooldown) => patch(i, { cooldown })} />
                <Opt label="소모 자원" value={s.resourceCost} max={999} onChange={(resourceCost) => patch(i, { resourceCost })} />
                <Opt label="획득 자원" value={s.resourceGain} max={999} onChange={(resourceGain) => patch(i, { resourceGain })} />
                <Field label="메모">{(id) => <input id={id} className="field" maxLength={200} value={s.note} onChange={(e) => patch(i, { note: e.target.value })} />}</Field>
              </div>
            </details>
          </li>
        ))}</ol>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button disabled={steps.length >= MAX} onClick={() => set([...steps, blank(steps.at(-1)?.characterId ?? ids[0] ?? "detective")])}><Plus size={17} />동작 추가</Button>
          <Button onClick={() => { update(() => ({ rotation: steps })); setSaved(true); }}>{saved ? "저장했습니다" : "브라우저에 저장"}</Button>
          <ShareButton path={`/combat/rotations/?r=${encodeRotation(steps)}`} label="사이클 링크 복사" />
          <Link href="/tools/damage/" className="link inline-flex min-h-11 items-center">피해량 계산기로 이동</Link>
        </div>
      </Section>
      <Section title="4. 점검과 개선" id="check">
        <ul className="divide-y divide-line border-y border-line" aria-live="polite">{issues.map((x, i) => <li key={i} className="grid gap-x-4 py-3 sm:grid-cols-[6rem_1fr]"><span className="font-semibold text-warn">{x.step === null ? "전체" : `${x.step + 1}번 동작`}</span><span>{x.text}</span></li>)}{!issues.length && <li className="py-3 text-ok">입력한 값에서는 문제를 찾지 못했습니다.</li>}</ul>
        {changed && <div className="mt-5"><h3 className="mb-3 text-lg font-semibold">순서 제안</h3><div className="grid gap-5 lg:grid-cols-2"><div className="min-w-0"><p className="mb-2 text-sm text-muted">지금</p><Lanes steps={steps} /></div><div className="min-w-0"><p className="mb-2 text-sm text-muted">제안: 버프를 딜러 직전에 모으고, 짧은 버프일수록 늦게</p><Lanes steps={better} /></div></div><Button className="mt-4" onClick={() => set(better)}>제안 순서 적용</Button></div>}
      </Section>
      <Section title="입문과 숙련 비교" id="compare"><CompareRotations /></Section>
    </>
  );
}
