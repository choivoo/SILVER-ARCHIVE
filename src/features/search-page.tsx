"use client";
import { useState } from "react";
import { Chips } from "@/components/ui/fields";
import { SearchResults } from "@/features/shell/search-dialog";
import { search, type SearchKind } from "@/lib/search";
import { useQuery } from "@/lib/storage";
export function SearchPage() {
  const query = (useQuery().get("q") ?? "").slice(0, 100);
  const [draft, setDraft] = useState<string | null>(null);
  const [kinds, setKinds] = useState<SearchKind[]>([]);
  const q = draft ?? query;
  const all = search(q, 200);
  const present = [...new Set(all.map((r) => r.kind))];
  const active = kinds.filter((k) => present.includes(k));
  const list = active.length ? all.filter((r) => active.includes(r.kind)) : all;
  return (
    <>
      <label htmlFor="sq" className="sr-only">검색어</label><input id="sq" type="search" className="field mb-5" maxLength={100} placeholder="캐릭터, 동기, 공략, 용어" value={q} onChange={(e) => setDraft(e.target.value)} />
      {present.length > 1 && <Chips label="종류" selected={active} options={present.map((k) => ({ value: k, label: `${k} ${all.filter((r) => r.kind === k).length}` }))} onToggle={(k) => setKinds(kinds.includes(k) ? kinds.filter((x) => x !== k) : [...kinds, k])} />}
      <p aria-live="polite" className="my-4 text-muted">{q.trim() ? list.length ? `${list.length}건` : `‘${q}’에 맞는 항목이 없습니다. 더 짧은 단어로 찾아보세요.` : "검색어를 입력하세요."}</p>
      <SearchResults results={list} />
    </>
  );
}
