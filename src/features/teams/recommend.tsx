"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TeamRow } from "@/components/character-card";
import { Section } from "@/components/page";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/fields";
import { characterById, playable } from "@/data/characters";
import { enemies } from "@/data/world";
import { useMounted, useUserData } from "@/lib/storage";
import { encodeTeam, recommendTeams, type RecommendInput } from "@/lib/team";
import { cn } from "@/lib/utils";

const free = ["detective", "cynthia-ii", "cordelia", "lorin", "firtho", "alf", "susan"];
export function TeamRecommend() {
  const { data, toggle, update } = useUserData();
  const mounted = useMounted();
  const owned = useMemo(() => (mounted ? data.ownedCharacters : []), [mounted, data.ownedCharacters]);
  const [lead, setLead] = useState("");
  const [showMethod, setShowMethod] = useState(false);
  const [style, setStyle] = useState<RecommendInput["playstyle"]>("any");
  const [invest, setInvest] = useState<RecommendInput["investment"]>("f2p");
  const [enemy, setEnemy] = useState("");
  const leadId = owned.includes(lead) ? lead : "";
  const usable = owned.filter((id) => characterById.get(id)?.availability === "playable");
  const results = useMemo(() => recommendTeams({ owned, ownedMotives: data.ownedMotives, lead: leadId || null, playstyle: style, investment: invest, enemyId: enemy || null }), [owned, data.ownedMotives, leadId, style, invest, enemy]);
  return (
    <>
      <Section title="1. 보유 캐릭터" id="owned" className="mt-0" action={<span className="flex gap-2"><Button size="sm" onClick={() => update((d) => ({ ownedCharacters: [...new Set([...d.ownedCharacters, ...free])] }))}>무료 획득 7명 추가</Button><Button size="sm" variant="ghost" onClick={() => update((d) => ({ ownedCharacters: d.ownedCharacters.filter((id) => !characterById.has(id)) }))}>모두 해제</Button></span>}>
        <div role="group" aria-label="보유 캐릭터" className="flex flex-wrap gap-2">{playable.map((c) => { const on = owned.includes(c.id); return <button key={c.id} type="button" aria-pressed={on} onClick={() => toggle("ownedCharacters", c.id)} className={cn("min-h-11 rounded-[4px] border px-3", on ? "border-gold bg-gold font-semibold text-ink" : "border-line hover:border-gold")}>{c.nameKo}</button>; })}</div>
        <p className="mt-2 text-sm text-muted">선택한 내용은 이 브라우저에 저장되고 대시보드와 연결됩니다. 무료 7명은 스토리, 출석, 사전예약, 과제 보상으로 받는다고 소개된 캐릭터이며, 아직 못 받았다면 눌러서 해제하세요.</p>
      </Section>
      <Section title="2. 조건" id="cond">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SelectField label="중심 캐릭터" value={leadId} onChange={setLead} options={[{ value: "", label: "자동" }, ...usable.map((id) => ({ value: id, label: characterById.get(id)!.nameKo }))]} />
          <SelectField label="플레이 방식" value={style} onChange={setStyle} options={[{ value: "any", label: "상관없음" }, { value: "skill", label: "스킬 중심" }, { value: "resonance", label: "공명 중심" }]} />
          <SelectField label="투자 수준" value={invest} onChange={setInvest} options={[{ value: "f2p", label: "무과금" }, { value: "low", label: "저투자" }, { value: "mid", label: "중투자" }, { value: "high", label: "고투자" }]} />
          <SelectField label="상대할 보스" value={enemy} onChange={setEnemy} options={[{ value: "", label: "일반 콘텐츠" }, ...enemies.map((e) => ({ value: e.id, label: e.nameKo ?? e.nameEn }))]} />
        </div>
      </Section>
      <Section title="3. 추천 파티" id="result">
        <button type="button" aria-expanded={showMethod} onClick={() => setShowMethod((v) => !v)} className="mb-4 min-h-11 rounded border border-line px-4 text-sm text-gold hover:border-gold">{showMethod ? "추천 기준 접기" : "추천 기준 자세히 보기"}</button>
        {showMethod && <div className="card mb-4 p-4 text-sm"><h3 className="font-semibold text-gold">추천 방식과 한계</h3><p className="mt-2 text-muted">보유 캐릭터와 선택한 중심 캐릭터, 역할 조합, 플레이 방식, 투자 수준, 보스 내성을 기반으로 후보를 정렬합니다. AI 언어 모델이 아닌 규칙 기반 추천이며 실측 DPS, 클리어 시간 또는 승률을 예측하지 않습니다.</p><p className="mt-2 text-muted">전용 동기 및 장비 보유 상태가 정확하지 않으면 결과도 달라질 수 있습니다. 상세 팀 페이지에서 사이클과 출처를 함께 확인하세요.</p></div>}
        <div aria-live="polite">
          {usable.length < 4 ? <p className="card p-6 text-muted">보유 캐릭터를 4명 이상 골라 주세요. 지금은 {usable.length}명입니다.</p>
            : results.length === 0 ? <p className="card p-6 text-muted">조건에 맞는 편성이 없습니다. 딜러를 추가하거나 플레이 방식을 ‘상관없음’으로 바꿔 보세요.</p>
            : <ol className="space-y-4">{results.map((r, i) => <li key={r.members.join()} className="card p-5"><h3 className="mb-3 text-lg font-semibold">{i + 1}순위{r.known && <> · <Link className="link" href={`/teams/${r.known.id}/`}>{r.known.nameKo}</Link></>}</h3><TeamRow members={r.members} /><ul className="mt-4 list-disc space-y-1 pl-5 marker:text-gold">{r.reasons.map((x) => <li key={x}>{x}</li>)}</ul><Link className="link mt-2 inline-block py-2 text-sm" href={`/teams/builder/?t=${encodeTeam(r.members)}`}>빌더에서 열기</Link></li>)}</ol>}
        </div>
        <p className="mt-3 text-sm text-muted">역할 구성, 시너지 설명, 보스 내성으로 정한 순서입니다. 실측 피해량 순위가 아닙니다.</p>
      </Section>
    </>
  );
}
