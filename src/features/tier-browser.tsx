"use client";
import { useState } from "react";
import { MiniCharacter, TierMark } from "@/components/character-card";
import { Chips } from "@/components/ui/fields";
import { characterById } from "@/data/characters";
import { tierLists } from "@/data/tiers";
import { attributeLabel } from "@/data/terms";
import { cn } from "@/lib/utils";
import type { Attribute } from "@/types/schema";
import { EvidenceNote } from "@/components/evidence";
import { useMounted, useUserData } from "@/lib/storage";

const tierHelp = { S: "대부분의 자료가 최상위로 평가", A: "역할이 뚜렷하고 널리 추천됨", B: "조건이 맞을 때 가치가 있음", hold: "출시 전이거나 근거 부족" };
export function TierBrowser() {
  const [id, setId] = useState("general");
  const [attr, setAttr] = useState<Attribute[]>([]);
  const [rarity, setRarity] = useState<("4" | "5" | "owned")[]>([]);
  const { data } = useUserData();
  const mounted = useMounted();
  const list = tierLists.find((l) => l.id === id)!;
  const flip = <T,>(l: T[], v: T) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const stars = rarity.filter((r) => r !== "owned");
  const entries = list.entries.filter((e) => { const c = characterById.get(e.characterId)!; return (!attr.length || attr.includes(c.attribute)) && (!stars.length || stars.includes(String(c.rarity) as "4" | "5")) && (!mounted || !rarity.includes("owned") || data.ownedCharacters.includes(c.id)); });
  return (
    <>
      <div role="group" aria-label="평가 환경" className="mb-5 flex flex-wrap gap-x-1 border-b border-line">
        {tierLists.map((l) => <button key={l.id} type="button" aria-pressed={l.id === id} onClick={() => setId(l.id)} className={cn("-mb-px min-h-11 border-b-2 px-3", l.id === id ? "border-gold font-semibold text-gold" : "border-transparent text-silver hover:text-text")}>{l.nameKo}</button>)}
      </div>
      <p className="mb-4 text-muted">{list.description}</p>
      <div className="mb-6 space-y-3">
        <Chips label="속성" options={(Object.entries(attributeLabel) as [Attribute, { ko: string }][]).map(([value, l]) => ({ value, label: l.ko }))} selected={attr} onToggle={(v) => setAttr(flip(attr, v))} />
        <Chips label="조건" options={[{ value: "5", label: "5성" }, { value: "4", label: "4성" }, { value: "owned", label: "보유 중만" }]} selected={rarity} onToggle={(v) => setRarity(flip(rarity, v))} />
      </div>
      {list.entries.length === 0 ? <p className="card p-6 text-muted">탐험 성능을 비교할 근거가 부족해 등급을 매기지 않았습니다. 믿을 만한 자료가 나오면 추가합니다.</p> : (
        <div className="space-y-3">
          {(["S", "A", "B", "hold"] as const).map((tier) => {
            const rows = entries.filter((e) => e.tier === tier);
            return rows.length ? (
              <section key={tier} aria-label={`${tier === "hold" ? "평가 보류" : `${tier} 티어`}`} className="card grid gap-4 p-4 md:grid-cols-[9rem_1fr]">
                <div><TierMark tier={tier} /><p className="mt-1.5 text-sm text-muted">{tierHelp[tier]}</p></div>
                <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">{rows.map((e) => <li key={e.characterId}><MiniCharacter id={e.characterId} /><p className="mt-1.5 text-sm text-text/85">{e.reason}</p></li>)}</ul>
              </section>
            ) : null;
          })}
          {!entries.length && <p className="py-8 text-center text-muted">조건에 맞는 캐릭터가 없습니다.</p>}
          <EvidenceNote evidence={list.entries[0]!.evidence} />
        </div>
      )}
    </>
  );
}
