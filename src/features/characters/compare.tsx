"use client";
import { useState } from "react";
import { TierMark, tierOf } from "@/components/character-card";
import { Emblem } from "@/components/emblem";
import { Missing } from "@/components/page";
import { characterById, characters } from "@/data/characters";
import { teams } from "@/data/teams";
import { attributeLabel, playstyleLabel, roleLabel } from "@/data/terms";
import { CompareTable } from "@/features/compare-table";
import { num } from "@/lib/utils";
import { StatusBadge } from "@/components/evidence";

const dep = { low: "낮음", medium: "보통", high: "높음", unknown: "데이터 부족" };
const dif = { easy: "쉬움", normal: "보통", hard: "어려움", unknown: "데이터 부족" };
export function CharacterCompare() {
  const [ids, setIds] = useState(["cinderella", "detective"]);
  const c = (id: string) => characterById.get(id)!;
  const list = (l: string[]) => <ul className="list-disc space-y-1 pl-4 marker:text-gold">{l.map((x) => <li key={x}>{x}</li>)}</ul>;
  return (
    <CompareTable noun="캐릭터" selected={ids} onChange={setIds} options={characters.map((x) => ({ value: x.id, label: x.nameKo }))} rows={[
      { label: "문장", cell: (id) => <Emblem character={c(id)} className="w-20" /> },
      { label: "종합 티어", cell: (id) => <TierMark tier={tierOf(id)} /> },
      { label: "역할", cell: (id) => `${c(id).rarity}성 · ${playstyleLabel[c(id).playstyle]} ${roleLabel[c(id).role]}` },
      { label: "속성", cell: (id) => attributeLabel[c(id).attribute].ko },
      { label: "획득", cell: (id) => c(id).acquisition },
      { label: "80레벨 능력치", cell: (id) => { const s = c(id).stats; return s ? <>HP {num(s.hp)} · 공 {num(s.atk)} · 방 {num(s.def)} <StatusBadge status={s.evidence.status} /></> : <Missing />; } },
      { label: "강점", cell: (id) => list(c(id).strengths) }, { label: "약점", cell: (id) => list(c(id).weaknesses) },
      { label: "무과금 투자", cell: (id) => c(id).investment.f2p }, { label: "고투자", cell: (id) => c(id).investment.high },
      { label: "등록된 파티", cell: (id) => `${teams.filter((t) => t.members.includes(id)).length}개` },
      { label: "동기 의존도", cell: (id) => dep[c(id).motiveDependency] }, { label: "조작 난도", cell: (id) => dif[c(id).difficulty] },
    ]} />
  );
}
