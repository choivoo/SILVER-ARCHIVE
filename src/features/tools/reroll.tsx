"use client";
import { useState } from "react";
import { Notice, Section } from "@/components/page";
import { NumberField, SelectField } from "@/components/ui/fields";
import { gachaRules, rerollEstimate, type GachaKind } from "@/lib/gacha";
import { pct } from "@/lib/utils";
import { kindOptions } from "./gacha";
const hours = (m: number) => (m < 60 ? `${Math.round(m)}분` : `${(m / 60).toFixed(1)}시간`);
export function RerollCalculator() {
  const [kind, setKind] = useState<GachaKind>("limited-character");
  const [draws, setDraws] = useState(38);
  const [min, setMin] = useState(33);
  const [budget, setBudget] = useState(3);
  const r = rerollEstimate({ kind, draws, minutesPerRun: min });
  const runs = Math.floor((budget * 60) / min);
  const inBudget = 1 - (1 - r.successRate) ** runs;
  return (
    <>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <SelectField label="노리는 대상" value={kind} onChange={setKind} options={kindOptions.filter((o) => gachaRules[o.value].softStart !== null)} />
          <NumberField label="한 계정에서 할 수 있는 뽑기" unit="회" value={draws} onChange={setDraws} min={1} max={300} hint="기본값 38회는 국내 매체 한 곳의 자료입니다. 실제로 받은 횟수를 넣으세요." />
          <NumberField label="한 번에 걸리는 시간" unit="분" value={min} onChange={setMin} min={1} max={600} hint="자료마다 26분에서 40분 사이입니다." />
          <NumberField label="쓸 수 있는 시간" unit="시간" value={budget} onChange={setBudget} min={1} max={200} />
        </div>
        <div className="card p-6" aria-live="polite">
          <p className="text-muted">평균 소요 시간 (추정)</p><p className="text-5xl font-semibold text-gold" data-testid="reroll-time">{hours(r.expectedMinutes)}</p>
          <dl className="mt-5 grid gap-3 xs:grid-cols-2"><div><dt className="text-sm text-muted">한 계정의 성공률</dt><dd className="text-xl font-semibold">{pct(r.successRate)}</dd></div><div><dt className="text-sm text-muted">평균 시도</dt><dd className="text-xl font-semibold">{r.expectedRuns.toFixed(1)}번</dd></div><div><dt className="text-sm text-muted">90% 성공까지</dt><dd className="text-xl font-semibold">{r.runsFor90}번, {hours(r.runsFor90 * min)}</dd></div><div><dt className="text-sm text-muted">{budget}시간 안에 성공</dt><dd className="text-xl font-semibold">{pct(inBudget)} ({runs}번 시도)</dd></div></dl>
        </div>
      </div>
      <Section title="해야 할까" id="advice"><Notice>{r.expectedMinutes > 600 ? "평균 10시간이 넘습니다. 그 시간에 본편을 진행해 확정까지 재화를 모으는 편이 낫습니다." : r.expectedMinutes > 240 ? "반나절 정도 걸립니다. 꼭 원하는 캐릭터가 있을 때만 권합니다." : "비교적 짧게 끝날 수 있습니다. 그래도 운이 나쁘면 평균의 두세 배가 걸립니다."}</Notice></Section>
    </>
  );
}
