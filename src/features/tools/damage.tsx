"use client";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Notice, Section } from "@/components/page";
import { Button } from "@/components/ui/button";
import { Field, NumberField, SelectField } from "@/components/ui/fields";
import { characterById, characters } from "@/data/characters";
import { hitDamage, marginalGains, rotationDamage, type DamageInput, type Hit } from "@/lib/damage";
import { num, pct } from "@/lib/utils";

interface Setup { atk: number; atkBonus: number; flatAtk: number; critRate: number; critDamage: number; damageBonus: number; amplify: number }
const base: Setup = { atk: 1000, atkBonus: 50, flatAtk: 0, critRate: 40, critDamage: 80, damageBonus: 30, amplify: 0 };
const fields: [keyof Setup, string, number][] = [["atk", "기초 공격력", 99999], ["atkBonus", "공격력 증가 (%)", 1000], ["flatAtk", "고정 공격력", 99999], ["critRate", "치명타 확률 (%)", 100], ["critDamage", "치명타 피해 (%)", 1000], ["damageBonus", "피해 증가 합계 (%)", 1000], ["amplify", "피해 증폭 (%)", 1000]];
const withStats = characters.filter((c) => c.stats);

function SetupForm({ label, value, onChange }: { label: string; value: Setup; onChange: (s: Setup) => void }) {
  return <fieldset className="card p-4"><legend className="float-left mb-3 w-full font-serif text-lg font-semibold text-gold">{label}</legend><div className="clear-both grid gap-3 xs:grid-cols-2">{fields.map(([k, l, max]) => <NumberField key={k} label={l} value={value[k]} max={max} step={0.1} onChange={(v) => onChange({ ...value, [k]: v })} />)}</div></fieldset>;
}
export function DamageCalculator() {
  const [a, setA] = useState(base);
  const [b, setB] = useState<Setup | null>(null);
  const [who, setWho] = useState("");
  const [level, setLevel] = useState(80);
  const [def, setDef] = useState(1000);
  const [res, setRes] = useState(10);
  const [pen, setPen] = useState(0);
  const [ign, setIgn] = useState(0);
  const [stun, setStun] = useState(1);
  const [mode, setMode] = useState<"normal" | "resonance">("normal");
  const [seconds, setSeconds] = useState(0);
  const [hits, setHits] = useState<(Hit & { key: number })[]>([{ key: 1, label: "주력기", multiplier: 3, count: 1 }]);
  const toInput = (s: Setup): DamageInput => ({ attackerLevel: level, atk: s.atk, atkBonus: s.atkBonus / 100, flatAtk: s.flatAtk, critRate: s.critRate / 100, critDamage: s.critDamage / 100, damageBonus: s.damageBonus / 100, amplify: s.amplify / 100, targetDefense: def, defenseIgnore: ign / 100, resistance: res / 100, penetration: pen / 100, stunMultiplier: stun, resonance: mode === "resonance" });
  const ra = rotationDamage(toInput(a), hits, seconds || null);
  const rb = b && rotationDamage(toInput(b), hits, seconds || null);
  const one = hitDamage(toInput(a), hits[0]?.multiplier ?? 1);
  const gains = marginalGains(toInput(a));
  const top = Math.max(...gains.map((g) => g.gain), 0.0001);
  return (
    <>
      <Notice tone="warn">이 계산기는 커뮤니티 추정 피해 공식을 사용합니다. 공식 게임 계산식이 아니며, 스킬 배율과 적 방어력은 직접 확인해야 합니다. 표시되는 DPS는 입력한 사이클 시간에 따른 추정치로 실제 전투의 이동·교체·피격 시간을 반영하지 않습니다.</Notice>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <div className="max-w-sm"><SelectField label="기초 공격력 불러오기" value={who} onChange={(id) => { setWho(id); const s = characterById.get(id)?.stats; if (s) { setA({ ...a, atk: s.atk }); if (b) setB({ ...b, atk: s.atk }); } }} options={[{ value: "", label: "직접 입력" }, ...withStats.map((c) => ({ value: c.id, label: `${c.nameKo} (80레벨 ${num(c.stats!.atk)})` }))]} hint="동기의 공격력은 빠져 있으니 더해 주세요." /></div>
          <div className="grid gap-5 xl:grid-cols-2"><SetupForm key={`a${who}`} label="세팅 A" value={a} onChange={setA} />{b ? <SetupForm key={`b${who}`} label="세팅 B" value={b} onChange={setB} /> : <Button className="self-start" onClick={() => setB({ ...a })}>비교할 세팅 추가</Button>}</div>
          {b && <Button size="sm" variant="ghost" onClick={() => setB(null)}>세팅 B 지우기</Button>}
          <fieldset><legend className="mb-3 font-serif text-xl font-semibold">대상과 조건</legend><div className="grid gap-3 xs:grid-cols-2 lg:grid-cols-4"><NumberField label="내 레벨" value={level} onChange={setLevel} min={1} max={80} /><NumberField label="적 방어력" value={def} onChange={setDef} max={99999} hint="보스별 값은 미공개" /><NumberField label="적 내성 (%)" value={res} onChange={setRes} max={100} step={0.1} hint="보통 10, 저항 속성 40" /><NumberField label="내성 관통 (%)" value={pen} onChange={setPen} max={100} step={0.1} /><NumberField label="방어 무시 (%)" value={ign} onChange={setIgn} max={100} step={0.1} /><NumberField label="그로기 배율" value={stun} onChange={setStun} min={1} max={10} step={0.1} hint="평소 1, 정확한 값은 게임 내 확인" /><SelectField label="피해 종류" value={mode} onChange={setMode} options={[{ value: "normal", label: "일반 피해" }, { value: "resonance", label: "공명 피해" }]} hint={mode === "resonance" ? "방어력을 무시합니다. 치명타는 공명 전용 값을 넣으세요." : undefined} /></div></fieldset>
          <fieldset><legend className="mb-3 font-serif text-xl font-semibold">한 사이클에 넣는 공격</legend>
            <ul className="space-y-3">{hits.map((h, i) => { const patch = (p: Partial<Hit>) => setHits(hits.map((x, k) => (k === i ? { ...x, ...p } : x))); return <li key={h.key} className="grid items-end gap-3 xs:grid-cols-2 sm:grid-cols-[1fr_8rem_6rem_auto]"><Field label="이름">{(id) => <input id={id} className="field" maxLength={30} value={h.label} onChange={(e) => patch({ label: e.target.value })} />}</Field><NumberField label="배율 (%)" value={Math.round(h.multiplier * 10000) / 100} onChange={(v) => patch({ multiplier: v / 100 })} max={100000} step={0.01} /><NumberField label="횟수" value={h.count} onChange={(count) => patch({ count })} max={999} /><Button size="icon" variant="ghost" aria-label={`${h.label} 삭제`} disabled={hits.length === 1} onClick={() => setHits(hits.filter((_, k) => k !== i))}><Trash2 size={17} /></Button></li>; })}</ul>
            <div className="mt-3 flex flex-wrap items-end gap-4"><Button disabled={hits.length >= 20} onClick={() => setHits([...hits, { key: Date.now(), label: `공격 ${hits.length + 1}`, multiplier: 1, count: 1 }])}><Plus size={17} />공격 추가</Button><div className="w-44"><NumberField label="사이클 시간 (초)" value={seconds} onChange={setSeconds} max={600} step={0.1} hint="0이면 DPS를 숨깁니다." /></div></div>
          </fieldset>
        </div>
        <aside className="card h-fit p-5 lg:sticky lg:top-24" aria-live="polite">
          <p className="text-muted">사이클 기대 피해 (비공식 추정)</p><p className="text-4xl font-semibold tabular-nums text-gold" data-testid="dpr">{num(Math.round(ra.dpr))}</p>
          {ra.dps !== null && <p className="text-lg">초당 {num(Math.round(ra.dps))}</p>}
          {rb && <p className="mt-3 border-t border-line pt-3">세팅 B <strong>{num(Math.round(rb.dpr))}</strong><br /><span className={rb.dpr >= ra.dpr ? "text-ok" : "text-bad"}>{ra.dpr > 0 ? `A보다 ${pct(Math.abs(rb.dpr / ra.dpr - 1))} ${rb.dpr >= ra.dpr ? "높음" : "낮음"}` : "비교 불가"}</span></p>}
          <dl className="mt-4 space-y-1 border-t border-line pt-4 text-sm"><div className="flex justify-between"><dt className="text-muted">첫 공격, 치명타 없음</dt><dd className="tabular-nums">{num(Math.round(one.normal))}</dd></div><div className="flex justify-between"><dt className="text-muted">첫 공격, 치명타</dt><dd className="tabular-nums">{num(Math.round(one.crit))}</dd></div></dl>
          <h3 className="mb-2 mt-5 font-semibold">세팅 A에서 무엇을 올릴까</h3><ul className="space-y-2">{gains.map((g) => <li key={g.label} className="text-sm"><span className="flex justify-between"><span>{g.label}</span><span className="font-semibold tabular-nums">+{pct(g.gain)}</span></span><span aria-hidden className="mt-1 block h-1.5 rounded-r bg-gold" style={{ width: `${(g.gain / top) * 100}%` }} /></li>)}</ul>
        </aside>
      </div>
      <Section title="공식" id="formula"><p className="max-w-3xl">공격력 × 배율 × (1 + 피해 증가) × (1 + 증폭) × (1 + 관통 − 내성) × 방어 계수 × 그로기 배율 × (1 + 치명타 확률 × 치명타 피해)</p><p className="mt-2 max-w-3xl text-muted">방어 계수 = (레벨 × 10 + 200) ÷ (레벨 × 10 + 200 + 방어력 × (1 − 방어 무시)). 커뮤니티 정리본 v3.0을 인용했습니다.</p></Section>
    </>
  );
}
