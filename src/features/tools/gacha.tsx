"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Notice, Section } from "@/components/page";
import { NumberField, SelectField } from "@/components/ui/fields";
import { calculateGacha, gachaRules, MAX_DRAWS, maxDrawsFor, validateGachaInput, type GachaKind } from "@/lib/gacha";
import { num, pct } from "@/lib/utils";

export const kindOptions = (Object.values(gachaRules)).map((r) => ({ value: r.kind, label: r.label }));
const W = 640, H = 250, L = 44, R = 12, T = 14, B = 34;

/** 단일 계열 누적 확률 곡선. 포인터·방향키로 값을 읽는다. */
export function ProbabilityCurve({ values, draws }: { values: number[]; draws: number }) {
  const n = values.length - 1;
  const [hover, setHover] = useState<number | null>(null);
  const at = Math.min(n, hover ?? draws);
  const x = (i: number) => L + (i / n) * (W - L - R);
  const y = (v: number) => T + (1 - v) * (H - T - B);
  const step = Math.max(1, Math.floor(n / 300));
  const pts = values.map((v, i) => [i, v] as const).filter(([i]) => i % step === 0 || i === n);
  const path = pts.map(([i, v], k) => `${k ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const tip = x(at) > W - 170 ? x(at) - 150 : x(at) + 12;
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full touch-pan-y" role="slider" tabIndex={0} aria-label="뽑기 횟수별 누적 확률" aria-valuemin={0} aria-valuemax={n} aria-valuenow={at} aria-valuetext={`${at}회까지 ${pct(values[at]!)}`}
        onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setHover(Math.min(n, Math.max(0, Math.round((((e.clientX - r.left) / r.width) * W - L) / (W - L - R) * n)))); }}
        onPointerLeave={() => setHover(null)} onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); setHover(Math.min(n, Math.max(0, at + (e.key === "ArrowRight" ? 1 : -1)))); } }}>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#333e56" /><text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="12" fill="#a8adba">{v * 100}%</text></g>)}
        {[0, 0.25, 0.5, 0.75, 1].map((v) => <text key={v} x={x(v * n)} y={H - 12} textAnchor={v === 1 ? "end" : "middle"} fontSize="12" fill="#a8adba">{Math.round(v * n)}회</text>)}
        <path d={path} fill="none" stroke="#d6b878" strokeWidth="2" strokeLinejoin="round" />
        <line x1={x(at)} x2={x(at)} y1={T} y2={H - B} stroke="#aab8cf" strokeDasharray="3 3" />
        <circle cx={x(at)} cy={y(values[at]!)} r="5" fill="#d6b878" stroke="#0d111b" strokeWidth="2" />
        <g pointerEvents="none"><rect x={tip} y={H - B - 50} width="138" height="42" rx="3" fill="#0d111b" stroke="#333e56" /><text x={tip + 10} y={H - B - 33} fontSize="12" fill="#a8adba">{at}회까지</text><text x={tip + 10} y={H - B - 15} fontSize="15" fontWeight="600" fill="#f4f1e9">{pct(values[at]!)}</text></g>
      </svg>
      <figcaption className="text-sm text-muted">뽑기 횟수에 따라 목표를 달성할 누적 확률 (추정)</figcaption>
    </figure>
  );
}

export function GachaCalculator() {
  const [kind, setKind] = useState<GachaKind>("limited-character");
  const [pity, setPity] = useState(0);
  const [draws, setDraws] = useState(70);
  const [wanted, setTarget] = useState(1);
  const rule = gachaRules[kind];
  const target = Math.min(wanted, rule.maxTarget);
  const input = { kind, pity: Math.min(pity, rule.pity - 1), draws, target };
  const error = validateGachaInput(input);
  const max = maxDrawsFor(kind, input.pity, target);
  const result = useMemo(() => {
    if (error || rule.softStart === null) return null;
    const i = { kind, pity: input.pity, draws, target };
    const curve = calculateGacha({ ...i, draws: Math.min(MAX_DRAWS, Math.max(draws, max)) }).cumulative;
    return { est: calculateGacha(i), low: calculateGacha(i, "lower").probability, high: calculateGacha(i, "upper").probability, curve };
  }, [error, rule.softStart, kind, input.pity, draws, target, max]);
  const need = (p: number) => { const n = result?.curve.findIndex((v) => v >= p) ?? -1; return n < 0 ? null : n; };
  /** 확정이 아닌데 반올림 때문에 100%로 보이는 일을 막는다. */
  const show = (v: number) => (draws < max && v > 0.9994 ? "99.9% 이상" : pct(v));
  const exact = !!result && result.high - result.low < 1e-9;
  const short = Math.max(0, max - draws);
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
        <div className="space-y-4">
          <SelectField label="뽑기 종류" value={kind} onChange={(k) => { setKind(k); setPity(0); }} options={kindOptions} hint={`대상: ${rule.target}`} />
          <NumberField key={kind} label="마지막 5성 이후 누적" unit="회" value={input.pity} onChange={setPity} max={rule.pity - 1} hint={`${rule.pity}회째에는 반드시 나옵니다.`} />
          <NumberField label="이번에 할 뽑기" unit="회" value={draws} onChange={setDraws} max={MAX_DRAWS} />
          <NumberField label="목표 개수" unit="개" value={target} onChange={setTarget} min={1} max={rule.maxTarget} hint="동기 1장, 캐릭터 자질 1개도 각각 1개로 셉니다." />
        </div>
        <div aria-live="polite">
          {result ? (
            <>
              <p className="text-muted">{draws}회 안에 {target}개 이상 얻을 확률 {exact ? <span className="text-ok">(공개된 값으로 확정)</span> : <span className="text-warn">(추정)</span>}</p>
              <p className="text-6xl font-semibold tabular-nums text-gold" data-testid="gacha-probability">{show(result.est.probability)}</p>
              {!exact && <p className="mt-1 text-sm text-muted">공개된 값만으로 확실한 범위: {show(result.low)} ~ {show(result.high)}</p>}
              <div className="mt-5"><ProbabilityCurve values={result.curve} draws={draws} /></div>
            </>
          ) : rule.softStart === null ? <Notice tone="warn">{rule.label}의 회차별 확률은 공식 자료 미공개입니다. 그래서 확률 대신 확정 횟수만 계산합니다.<br /><strong className="text-lg">{draws >= max ? `${draws}회면 ${target}개가 확정입니다.` : `확정까지 ${short}회 더 필요합니다.`}</strong></Notice> : <Notice tone="warn">{error}</Notice>}
        </div>
      </div>
      <Section title="필요한 뽑기 수" id="need">
        <dl className="grid gap-px overflow-hidden rounded border border-line bg-line xs:grid-cols-2 lg:grid-cols-4">
          {([["평균", result ? `${result.est.expectedDraws.toFixed(1)}회` : "공식 자료 미공개", result ? `결정 약 ${num(Math.round(result.est.expectedDraws * rule.crystalsPerDraw))}` : ""], ["90% 확률", need(0.9) !== null ? `${need(0.9)}회` : "공식 자료 미공개", need(0.9) !== null ? `결정 ${num(need(0.9)! * rule.crystalsPerDraw)}` : ""], ["100% 확정", `${max}회`, `결정 ${num(max * rule.crystalsPerDraw)}`], ["확정까지 부족", `${short}회`, `결정 ${num(short * rule.crystalsPerDraw)}`]]).map(([k, v, s]) => <div key={k} className="bg-panel p-4"><dt className="text-sm text-muted">{k}</dt><dd className="text-xl font-semibold tabular-nums">{v}</dd><dd className="text-sm text-muted">{s}</dd></div>)}
        </dl>
        {result && target > 1 && <><h3 className="mb-2 mt-6 font-semibold">{draws}회 뽑았을 때 얻는 개수</h3><div className="overflow-x-auto"><table className="table max-w-md"><thead><tr><th scope="col">획득</th><th scope="col">확률</th></tr></thead><tbody>{result.est.distribution.map((p, i) => <tr key={i}><td>{i}개{i === target && " 이상"}</td><td className="tabular-nums">{pct(p)}</td></tr>)}</tbody></table></div></>}
      </Section>
      <Section title="계산 방법과 한계" id="method">
        <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
          {rule.softStart !== null && <><li>공식 공개 값: 기본 {pct(rule.base!)}, {rule.softStart}회째부터 상승, {rule.pity - 1}회째 {pct(rule.ceiling!)}, {rule.pity}회째 확정{rule.consolidated && `, 종합 ${pct(rule.consolidated)}`}.</li><li>{rule.softStart}회째와 {rule.pity - 1}회째 사이의 회차별 확률은 공개되지 않았습니다. 공식 종합 확률과 정확히 맞는 곡선을 역산해 사용하므로 결과는 추정치입니다.</li></>}
          {rule.softStart === null && <li>공식 공개 값: 기본 {pct(rule.base!)}, 종합 {pct(rule.consolidated!)}, {rule.pity}회 안에 확정. 확률이 오르는 구간은 공개되지 않았습니다.</li>}
          {kind === "beginner" && <li>10회씩만 뽑을 수 있고 탄환이 20% 할인되어 1회를 결정 {rule.crystalsPerDraw}개로 계산합니다. 50회를 채우면 닫힙니다.</li>}
          {kind === "standard-character" && <li>누적 200회를 채우면 「개막 출사표」로 상설 5성 1명을 한 번 고를 수 있습니다. 이 계산에는 넣지 않았습니다.</li>}
          {kind !== "beginner" && <li>뽑기 1회는 리액터 결정 {rule.crystalsPerDraw}개로 계산합니다.</li>}
        </ul>
        <p className="mt-3"><Link className="link" href="/tools/planner/">가진 재화로 몇 번 뽑는지 계산하기</Link> · <Link className="link" href="/sources/">출처 목록</Link></p>
      </Section>
    </>
  );
}
