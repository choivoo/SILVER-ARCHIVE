"use client";
import { useDeferredValue, useState } from "react";
import { CharacterCard, tierOf } from "@/components/character-card";
import { Button } from "@/components/ui/button";
import { Chips, SelectField } from "@/components/ui/fields";
import { characters } from "@/data/characters";
import { attributeLabel, identityLabel, playstyleLabel, roleLabel } from "@/data/terms";
import { useMounted, useUserData } from "@/lib/storage";
import type { Attribute, Identity, Playstyle, Role } from "@/types/schema";

const opts = <T extends string>(r: Record<T, string | { ko: string }>) => (Object.entries(r) as [T, string | { ko: string }][]).map(([value, l]) => ({ value, label: typeof l === "string" ? l : l.ko }));
const flip = <T,>(l: T[], v: T) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
const tierRank = { S: 0, A: 1, B: 2, hold: 3 };
type Sort = "tier" | "name" | "rarity" | "release";

export function CharacterBrowser() {
  const [q, setQ] = useState("");
  const [attr, setAttr] = useState<Attribute[]>([]);
  const [role, setRole] = useState<Role[]>([]);
  const [style, setStyle] = useState<Playstyle[]>([]);
  const [identity, setIdentity] = useState<Identity[]>([]);
  const [rarity, setRarity] = useState<("4" | "5")[]>([]);
  const [own, setOwn] = useState<("owned" | "missing")[]>([]);
  const [sort, setSort] = useState<Sort>("tier");
  const { data } = useUserData();
  const mounted = useMounted();
  const text = useDeferredValue(q).trim().toLowerCase();
  const list = characters
    .filter((c) => !text || [c.nameKo, c.nameEn, c.nameJa ?? "", ...c.aliases].some((n) => n.toLowerCase().includes(text)))
    .filter((c) => !attr.length || attr.includes(c.attribute))
    .filter((c) => !role.length || role.includes(c.role))
    .filter((c) => !style.length || style.includes(c.playstyle))
    .filter((c) => !identity.length || (c.identity !== null && identity.includes(c.identity)))
    .filter((c) => !rarity.length || rarity.includes(String(c.rarity) as "4" | "5"))
    .filter((c) => !mounted || own.length !== 1 || (own[0] === "owned") === data.ownedCharacters.includes(c.id))
    .sort((a, b) =>
      (sort === "tier" ? tierRank[tierOf(a.id)] - tierRank[tierOf(b.id)] : sort === "rarity" ? b.rarity - a.rarity : sort === "release" ? b.availableFrom.localeCompare(a.availableFrom) : 0) || a.nameKo.localeCompare(b.nameKo, "ko"));
  const active = attr.length + role.length + style.length + identity.length + rarity.length + own.length + (text ? 1 : 0);
  return (
    <>
      <div className="mb-6 space-y-4 rounded border border-line bg-panel p-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_12rem]">
          <div><label htmlFor="cq" className="mb-1.5 block text-sm font-semibold text-silver">이름 검색</label><input id="cq" type="search" className="field" placeholder="신데렐라, Rex, レックス" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <SelectField label="정렬" value={sort} onChange={setSort} options={[{ value: "tier", label: "티어순" }, { value: "name", label: "이름순" }, { value: "rarity", label: "등급순" }, { value: "release", label: "최신 출시순" }]} />
        </div>
        <Chips label="속성" options={opts(attributeLabel)} selected={attr} onToggle={(v) => setAttr(flip(attr, v))} />
        <Chips label="역할" options={opts(roleLabel)} selected={role} onToggle={(v) => setRole(flip(role, v))} />
        <details>
          <summary className="inline-flex min-h-11 items-center text-sm font-semibold text-gold">상세 조건</summary>
          <div className="mt-2 space-y-4">
            <Chips label="방식" options={opts(playstyleLabel)} selected={style} onToggle={(v) => setStyle(flip(style, v))} />
            <Chips label="클래스" options={opts(identityLabel)} selected={identity} onToggle={(v) => setIdentity(flip(identity, v))} />
            <Chips label="등급" options={[{ value: "5", label: "5성" }, { value: "4", label: "4성" }]} selected={rarity} onToggle={(v) => setRarity(flip(rarity, v))} />
            <Chips label="보유" options={[{ value: "owned", label: "보유" }, { value: "missing", label: "미보유" }]} selected={own} onToggle={(v) => setOwn(flip(own, v))} />
          </div>
        </details>
      </div>
      <div className="mb-3 flex min-h-11 items-center justify-between gap-3">
        <p aria-live="polite" className="text-muted"><strong className="text-text">{list.length}</strong>명</p>
        {active > 0 && <Button variant="ghost" size="sm" onClick={() => { setQ(""); setAttr([]); setRole([]); setStyle([]); setIdentity([]); setRarity([]); setOwn([]); }}>조건 {active}개 지우기</Button>}
      </div>
      {list.length ? <ul className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">{list.map((c) => <li key={c.id} className="fade-in"><CharacterCard character={c} /></li>)}</ul>
        : <p className="py-10 text-center text-muted">조건에 맞는 캐릭터가 없습니다. 조건을 하나씩 지워 보세요.</p>}
    </>
  );
}
