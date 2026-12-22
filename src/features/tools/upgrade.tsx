"use client";
import { useState } from "react";
import { EvidenceNote } from "@/components/evidence";
import { Section } from "@/components/page";
import { NumberField, SelectField } from "@/components/ui/fields";
import { characterById, characters } from "@/data/characters";
import { breakCosts, levelingEvidence, MOTIVE_1_TO_80_OUNCE, planLevels } from "@/lib/leveling";
import { useMounted, useQuery, useUserData } from "@/lib/storage";
import { num } from "@/lib/utils";

export function UpgradeCalculator() {
  const q = useQuery().get("c") ?? "";
  const [pick, setPick] = useState<string | null>(null);
  const who = pick ?? (characterById.has(q) ? q : "cinderella");
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(80);
  const { data, update } = useUserData();
  const mounted = useMounted();
  const have = mounted ? data.resources.ounce : 0;
  const c = characterById.get(who)!;
  const valid = to >= from;
  const p = valid ? planLevels(from, to) : null;
  const total = p?.totalOunce ?? null;
  const row = (k: string, v: string) => <div key={k} className="flex justify-between gap-4 border-b border-line py-2.5"><dt className="text-muted">{k}</dt><dd className="text-right font-semibold tabular-nums">{v}</dd></div>;
  return (
    <>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <SelectField label="캐릭터" value={who} onChange={setPick} options={characters.map((x) => ({ value: x.id, label: x.nameKo }))} />
          <div className="grid gap-4 xs:grid-cols-2"><NumberField label="현재 레벨" value={from} onChange={setFrom} min={1} max={80} /><NumberField label="목표 레벨" value={to} onChange={setTo} min={1} max={80} /></div>
          {mounted && <NumberField label="가진 온스" value={have} onChange={(ounce) => update((d) => ({ resources: { ...d.resources, ounce } }))} max={100000000} />}
        </div>
        <div className="card p-5" aria-live="polite">
          {p ? <><p className="text-muted">필요한 온스</p><p className="text-4xl font-semibold tabular-nums text-gold" data-testid="ounce-total">{total === null ? "일부 확인 중" : num(total)}</p>
            {total !== null && <p className={have >= total ? "text-ok" : "text-warn"}>{have >= total ? "지금 가진 온스로 충분합니다." : `${num(total - have)} 부족합니다.`}</p>}
            <dl className="mt-4">{row("경험치", p.exp === null ? "정보 확인 중" : num(p.exp))}{row("최상급 경험치 책", p.books === null ? "정보 확인 중" : `${num(p.books)}권`)}{row("레벨업 온스", p.levelOunce === null ? "정보 확인 중" : num(p.levelOunce))}{row("돌파 온스", `${num(p.breakOunce)} (${p.breaks}회)`)}</dl>
            {p.exp === null && <p className="mt-3 text-sm text-muted">경험치는 1, 60, 70, 80레벨 경계의 누적값만 확인했습니다. 그 사이 레벨은 돌파 비용만 계산합니다.</p>}</> : <p className="text-warn">목표 레벨이 현재보다 낮습니다.</p>}
          <EvidenceNote evidence={levelingEvidence} />
        </div>
      </div>
      <Section title="돌파 단계" id="breaks"><div className="overflow-x-auto"><table className="table max-w-xl"><thead><tr><th scope="col">돌파 시점</th><th scope="col">새 상한</th><th scope="col">온스</th></tr></thead><tbody>{breakCosts.map((b) => { const on = valid && b.from >= from && b.from < to; return <tr key={b.from} className={on ? "" : "text-muted"}><td>{b.from}레벨</td><td>{b.to}레벨</td><td className="tabular-nums">{num(b.ounce)}{on && <span className="ml-2 text-sm text-gold">필요</span>}</td></tr>; })}</tbody></table></div></Section>
      <Section title={`${c.nameKo} 돌파 재료`} id="mats">{c.breakMaterials ? <><p className="mb-2 text-muted">1레벨부터 80레벨까지 6단계를 모두 돌파할 때의 합계입니다. 단계별 수량은 확인 중입니다.</p><ul className="grid gap-x-8 sm:grid-cols-2">{c.breakMaterials.items.map((m) => <li key={m.name} className="flex justify-between border-b border-line py-2"><span>{m.name}</span><strong className="tabular-nums">{num(m.amount)}</strong></li>)}</ul><EvidenceNote evidence={c.breakMaterials.evidence} /></> : <p className="italic text-muted">재료 목록을 확인하지 못했습니다. 게임 내 잠재 능력 화면을 참고하세요.</p>}</Section>
      <Section title="동기 강화" id="motive"><p>동기를 1레벨에서 80레벨까지 올리는 데 온스 {num(MOTIVE_1_TO_80_OUNCE)}개가 듭니다. 구간별 비용은 정보 확인 중입니다.</p></Section>
    </>
  );
}
