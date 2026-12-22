"use client";
import Link from "next/link";
import { useState } from "react";
import { Section } from "@/components/page";
import { Button } from "@/components/ui/button";
import { NumberField, SelectField } from "@/components/ui/fields";
import { calculateGacha, CRYSTALS_PER_DRAW, gachaRules, maxDrawsFor, MAX_DRAWS, planDraws, type GachaKind } from "@/lib/gacha";
import { useMounted, useUserData } from "@/lib/storage";
import { num, pct } from "@/lib/utils";
import { kindOptions } from "./gacha";

export function ResourcePlanner() {
  const { data, update } = useUserData();
  const mounted = useMounted();
  const r = mounted ? data.resources : { crystals: 0, tickets: 0, ounce: 0 };
  const [days, setDays] = useState(14);
  const [daily, setDaily] = useState(0);
  const [once, setOnce] = useState(0);
  const [tickets, setTickets] = useState(0);
  const [buy, setBuy] = useState(0);
  const [kind, setKind] = useState<GachaKind>("limited-character");
  const [pity, setPity] = useState(0);
  const [target, setTarget] = useState(1);
  const income = days * daily + once;
  const plan = planDraws({ crystals: r.crystals, tickets: r.tickets, expectedCrystals: income, expectedTickets: tickets, purchasedCrystals: buy });
  const without = planDraws({ crystals: r.crystals, tickets: r.tickets, expectedCrystals: income, expectedTickets: tickets, purchasedCrystals: 0 });
  const rule = gachaRules[kind];
  const p = Math.min(pity, rule.pity - 1);
  const max = maxDrawsFor(kind, p, target);
  const prob = rule.softStart === null ? null : calculateGacha({ kind, pity: p, draws: Math.min(plan.total, MAX_DRAWS), target }).probability;
  const set = (k: "crystals" | "tickets") => (v: number) => update((d) => ({ resources: { ...d.resources, [k]: v } }));
  if (!mounted) return <div className="skeleton h-96" aria-label="불러오는 중" />;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div>
        <h2 className="mb-4 text-2xl font-semibold">가진 재화</h2>
        <div className="grid gap-4 xs:grid-cols-2"><NumberField label="리액터 결정" value={r.crystals} onChange={set("crystals")} max={100000000} hint="입력하면 자동 저장됩니다." /><NumberField label="이 뽑기에 쓸 수 있는 탄환" value={r.tickets} onChange={set("tickets")} max={10000} hint={`${rule.label}은 ${rule.ticket}을 씁니다.`} /></div>
        <Section title="앞으로 받을 재화" id="income"><div className="grid gap-4 xs:grid-cols-2"><NumberField label="기간" unit="일" value={days} onChange={setDays} max={365} /><NumberField label="하루 평균 획득 결정" value={daily} onChange={setDaily} max={100000} hint="공식 일일 총량을 확인하지 못했습니다. 며칠간 받은 양의 평균을 넣으세요." /><NumberField label="이벤트·업데이트 보상 결정" value={once} onChange={setOnce} max={10000000} /><NumberField label="받을 탄환" value={tickets} onChange={setTickets} max={10000} /><NumberField label="구매할 결정 (선택)" value={buy} onChange={setBuy} max={100000000} hint="없이도 계산됩니다. 과금 전후를 비교할 때만 넣으세요." /></div></Section>
        <Section title="목표" id="goal"><div className="grid gap-4 xs:grid-cols-3"><SelectField label="뽑기 종류" value={kind} onChange={(k) => { setKind(k); setPity(0); }} options={kindOptions.filter((o) => gachaRules[o.value].softStart !== null)} /><NumberField key={kind} label="현재 누적" value={p} onChange={setPity} max={rule.pity - 1} /><NumberField label="목표 개수" value={target} onChange={setTarget} min={1} max={10} /></div></Section>
      </div>
      <aside className="card h-fit p-5 lg:sticky lg:top-24" aria-live="polite">
        <p className="text-muted">예상 뽑기 횟수</p><p className="text-5xl font-semibold tabular-nums text-gold" data-testid="plan-total">{num(plan.total)}회</p>
        <p className="text-sm text-muted">결정으로 {num(plan.fromCrystals)}회 · 남는 결정 {plan.leftover}{buy > 0 && ` · 구매 없이는 ${num(without.total)}회`}</p>
        <dl className="mt-4 space-y-3 border-t border-line pt-4"><div><dt className="text-sm text-muted">목표 달성 확률 {prob !== null && "(추정)"}</dt><dd className="text-2xl font-semibold">{prob === null ? "공식 자료 미공개" : pct(prob)}</dd></div><div><dt className="text-sm text-muted">확정까지</dt><dd className="text-lg font-semibold">{plan.total >= max ? <span className="text-ok">확정 가능 ({num(plan.total - max)}회 여유)</span> : `${num(max - plan.total)}회, 결정 ${num((max - plan.total) * CRYSTALS_PER_DRAW)} 부족`}</dd></div></dl>
        <Link href="/guides/pull-advice/" className="link mt-4 inline-block py-2 text-sm">무엇을 뽑을지 고민된다면</Link>
        <Button variant="ghost" size="sm" onClick={() => { setDaily(0); setOnce(0); setTickets(0); setBuy(0); }}>예상 수입 지우기</Button>
      </aside>
    </div>
  );
}
