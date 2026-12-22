"use client";
import Link from "next/link";
import { useState } from "react";
import { TeamRow } from "@/components/character-card";
import { StatusBadge } from "@/components/evidence";
import { Chips, SelectField } from "@/components/ui/fields";
import { characterById, playable } from "@/data/characters";
import { teams } from "@/data/teams";
import { useMounted, useUserData } from "@/lib/storage";

const flip = <T,>(l: T[], v: T) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
export function TeamBrowser() {
  const [cond, setCond] = useState<("skill" | "resonance" | "free" | "ready")[]>([]);
  const [who, setWho] = useState("");
  const { data } = useUserData();
  const mounted = useMounted();
  const ready = (m: string[]) => m.every((id) => data.ownedCharacters.includes(id));
  const styles = cond.filter((c) => c === "skill" || c === "resonance");
  const list = teams.filter((t) => (!who || t.members.includes(who)) && (!styles.length || styles.includes(t.playstyle as "skill")) && (!cond.includes("free") || t.freeToPlay) && (!mounted || !cond.includes("ready") || ready(t.members)));
  return (
    <>
      <div className="mb-6 grid items-end gap-4 rounded border border-line bg-panel p-4 md:grid-cols-[14rem_1fr]">
        <SelectField label="포함할 캐릭터" value={who} onChange={setWho} options={[{ value: "", label: "전체" }, ...playable.map((c) => ({ value: c.id, label: c.nameKo }))]} />
        <Chips label="조건" selected={cond} onToggle={(v) => setCond(flip(cond, v))} options={[{ value: "skill", label: "스킬 중심" }, { value: "resonance", label: "공명 중심" }, { value: "free", label: "무과금 편성" }, { value: "ready", label: "지금 편성 가능" }]} />
      </div>
      <p aria-live="polite" className="mb-3 text-muted"><strong className="text-text">{list.length}</strong>개 파티</p>
      <ul className="space-y-4">{list.map((t) => <li key={t.id} className="card p-5"><div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1"><h2 className="text-lg font-semibold"><Link href={`/teams/${t.id}/`} className="hover:text-gold">{t.nameKo}</Link></h2><span className="text-sm text-silver">{t.origin === "in-game" ? "게임 내 추천" : "커뮤니티 추천"}</span>{t.freeToPlay && <span className="text-sm font-semibold text-ok">무과금</span>}{mounted && ready(t.members) && <span className="text-sm font-semibold text-gold">편성 가능</span>}<StatusBadge status={t.evidence.status} /></div><TeamRow members={t.members} /><p className="mt-3 text-text/85">{t.synergy}</p></li>)}</ul>
      {!list.length && <p className="py-10 text-center text-muted">{who ? `${characterById.get(who)?.nameKo} 포함 조건에 맞는 ` : "조건에 맞는 "}파티가 없습니다. <Link className="link" href="/teams/builder/">직접 만들어 보세요.</Link></p>}
    </>
  );
}
