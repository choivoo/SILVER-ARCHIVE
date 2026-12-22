"use client";
import Link from "next/link";
import { useState } from "react";
import { StatusBadge } from "@/components/evidence";
import { Chips } from "@/components/ui/fields";
import { characterById } from "@/data/characters";
import { motiveName, motives } from "@/data/motives";
import { identityLabel } from "@/data/terms";
import { useMounted, useUserData } from "@/lib/storage";
import type { Identity } from "@/types/schema";

const flip = <T,>(l: T[], v: T) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
export function MotiveBrowser() {
  const [q, setQ] = useState("");
  const [rarity, setRarity] = useState<string[]>([]);
  const [identity, setIdentity] = useState<Identity[]>([]);
  const { data } = useUserData();
  const mounted = useMounted();
  const text = q.trim().toLowerCase();
  const list = motives.filter((m) => (!text || `${m.nameKo ?? ""} ${m.nameEn ?? ""}`.toLowerCase().includes(text)) && (!rarity.length || rarity.includes(String(m.rarity))) && (!identity.length || (m.identity !== null && identity.includes(m.identity))));
  return (
    <>
      <div className="mb-6 space-y-4 rounded border border-line bg-panel p-4">
        <div className="max-w-md"><label htmlFor="mq" className="mb-1.5 block text-sm font-semibold text-silver">이름 검색</label><input id="mq" type="search" className="field" placeholder="한낮의 꿈, Ordinance" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <Chips label="등급" options={["5", "4", "3"].map((v) => ({ value: v, label: `${v}성` }))} selected={rarity} onToggle={(v) => setRarity(flip(rarity, v))} />
        <Chips label="클래스" options={(Object.entries(identityLabel) as [Identity, string][]).map(([value, label]) => ({ value, label }))} selected={identity} onToggle={(v) => setIdentity(flip(identity, v))} />
      </div>
      <p aria-live="polite" className="mb-3 text-muted"><strong className="text-text">{list.length}</strong>종{identity.length > 0 && " · 클래스가 확인되지 않은 동기는 제외됩니다"}</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <li key={m.id} className="fade-in">
            <Link href={`/motives/${m.id}/`} className="card lift group flex h-full flex-col p-4">
              <span className="flex items-center justify-between gap-2 text-sm"><span className={m.rarity === 5 ? "text-gold" : "text-silver"}>{m.rarity ? "★".repeat(m.rarity) : "등급 확인 중"}</span>{mounted && data.ownedMotives.includes(m.id) ? <span className="font-semibold text-ok">보유</span> : <StatusBadge status={m.evidence.status} />}</span>
              <span className="mt-2 font-serif text-lg font-semibold leading-snug group-hover:text-gold">{motiveName(m)}</span>
              {m.nameKo && m.nameEn && <span className="font-display text-muted">{m.nameEn}</span>}
              <span className="mt-2 text-sm text-text/85">{m.identity ? identityLabel[m.identity] : "클래스 확인 중"}{m.signatureOf && ` · ${characterById.get(m.signatureOf)!.nameKo} 전용`}</span>
              {m.effects[0] && <span className="mt-1 text-sm text-muted">{m.effects[0].label} {m.effects[0].value}</span>}
            </Link>
          </li>
        ))}
      </ul>
      {!list.length && <p className="py-10 text-center text-muted">조건에 맞는 동기가 없습니다. 조건을 지워 보세요.</p>}
    </>
  );
}
