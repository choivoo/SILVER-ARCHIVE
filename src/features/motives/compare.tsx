"use client";
import { useState } from "react";
import { StatusBadge } from "@/components/evidence";
import { Missing } from "@/components/page";
import { SelectField } from "@/components/ui/fields";
import { characterById, characters } from "@/data/characters";
import { motiveById, motiveName, motives } from "@/data/motives";
import { identityLabel } from "@/data/terms";
import { CompareTable } from "@/features/compare-table";

const forChar = (id: string) => { const c = characterById.get(id); return c ? [...c.motives.best, ...c.motives.budget] : []; };
export function MotiveCompare() {
  const [who, setWho] = useState("cinderella");
  const [ids, setIds] = useState(forChar("cinderella").map((r) => r.id));
  const m = (id: string) => motiveById.get(id)!;
  const c = characterById.get(who);
  return (
    <>
      <div className="mb-4 max-w-sm"><SelectField label="기준 캐릭터" value={who} onChange={(v) => { setWho(v); setIds(forChar(v).map((r) => r.id)); }} options={characters.map((x) => ({ value: x.id, label: x.nameKo }))} hint="캐릭터를 바꾸면 추천 동기가 자동으로 채워집니다." /></div>
      <CompareTable noun="동기" selected={ids} onChange={setIds} options={motives.map((x) => ({ value: x.id, label: motiveName(x) }))} rows={[
        { label: "등급", cell: (id) => (m(id).rarity ? `${m(id).rarity}성` : <Missing />) },
        { label: "클래스 일치", cell: (id) => { const i = m(id).identity; if (!i || !c?.identity) return <Missing />; return i === c.identity ? <span className="text-ok">일치 ({identityLabel[i]})</span> : <span className="text-bad">불일치 ({identityLabel[i]}) — 고유 효과 꺼짐</span>; } },
        { label: "기초 능력치", cell: () => <Missing /> },
        { label: "저단계 효과", cell: (id) => { const l = m(id).effects.filter((e) => e.rank !== "5단계"); return l.length ? <ul className="space-y-1">{l.map((e, k) => <li key={k}>{e.label} <strong>{e.value}</strong> <StatusBadge status={e.evidence.status} /></li>)}</ul> : <Missing />; } },
        { label: "최대 단계 효과", cell: (id) => { const l = m(id).effects.filter((e) => e.rank?.includes("5단계")); return l.length ? <ul>{l.map((e, k) => <li key={k}>{e.label} <strong>{e.value}</strong></li>)}</ul> : <Missing />; } },
        { label: `${c?.nameKo ?? ""} 추천 이유`, cell: (id) => forChar(who).find((r) => r.id === id)?.reason ?? <span className="text-muted">추천 자료 없음</span> },
        { label: "획득", cell: (id) => m(id).acquisition ?? <Missing /> },
      ]} />
    </>
  );
}
