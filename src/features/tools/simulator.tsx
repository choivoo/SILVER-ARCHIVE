"use client";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { NumberField, SelectField } from "@/components/ui/fields";
import { Section } from "@/components/page";
import { CRYSTALS_PER_DRAW, gachaRules, simulate, type GachaKind } from "@/lib/gacha";
import { cn, num, pct } from "@/lib/utils";
import { kindOptions } from "./gacha";

const options = kindOptions.filter((o) => gachaRules[o.value].softStart !== null);
export function GachaSimulator() {
  const [kind, setKind] = useState<GachaKind>("limited-character");
  const [draws, setDraws] = useState(100);
  const [pity, setPity] = useState(0);
  const [seed, setSeed] = useState(20261214);
  const p = Math.min(pity, gachaRules[kind].pity - 1);
  const { log, endPity } = useMemo(() => simulate(kind, draws, p, seed), [kind, draws, p, seed]);
  const hits = log.filter((l) => l.hit);
  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
      <div className="space-y-4">
        <SelectField label="뽑기 종류" value={kind} onChange={(k) => { setKind(k); setPity(0); }} options={options} />
        <NumberField label="뽑기 횟수" value={draws} onChange={setDraws} min={1} max={1000} />
        <NumberField key={kind} label="시작 누적 횟수" value={p} onChange={setPity} max={gachaRules[kind].pity - 1} />
        <NumberField label="시드" value={seed} onChange={setSeed} max={4294967295} hint="같은 시드는 언제나 같은 결과를 냅니다." />
        <Button variant="primary" onClick={() => setSeed(crypto.getRandomValues(new Uint32Array(1))[0]!)}>새 시드로 뽑기</Button>
      </div>
      <div>
        <p className="text-muted" aria-live="polite">{draws}회 중 {gachaRules[kind].target}</p>
        <p className="text-6xl font-semibold tabular-nums text-gold" data-testid="sim-hits">{hits.length}<span className="ml-1 text-2xl">개</span></p>
        <p className="mt-1 text-muted">실제 비율 {pct(hits.length / draws)} · 결정 {num(draws * CRYSTALS_PER_DRAW)} · 남은 누적 {endPity}회</p>
        <Section title="획득 기록" id="log">{hits.length ? <ol className="divide-y divide-line border-y border-line">{hits.map((h, i) => <li key={h.index} className="flex justify-between py-2"><span>{i + 1}번째 · {h.index}회째</span><span className="tabular-nums text-muted">누적 {h.pity}회에서 획득</span></li>)}</ol> : <p>이번에는 나오지 않았습니다.</p>}</Section>
        <details className="mt-6"><summary className="inline-flex min-h-11 items-center text-gold">뽑기 한 회씩 보기</summary><div className="mt-2 flex flex-wrap gap-1" role="img" aria-label={`${draws}회 중 ${hits.map((h) => h.index).join(", ") || "없음"}회째에 획득`}>{log.map((l) => <span key={l.index} title={`${l.index}회`} className={cn("size-3.5 rounded-[2px]", l.hit ? "bg-gold" : "bg-line")} />)}</div></details>
        <p className="mt-6 text-sm text-muted">추정 확률 곡선으로 만든 모의 결과이며 실제 게임 뽑기와 연결되지 않습니다. 4성 결과는 포함하지 않습니다.</p>
      </div>
    </div>
  );
}
