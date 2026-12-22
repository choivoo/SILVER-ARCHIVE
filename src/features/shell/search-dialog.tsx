"use client";
import { Search } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useEffect, useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { search, type SearchItem } from "@/lib/search";

export function SearchResults({ results, inDialog = false }: { results: SearchItem[]; inDialog?: boolean }) {
  return (
    <ul className="divide-y divide-line">
      {results.map((r) => {
        const link = (
          <Link href={r.href} className="group flex min-h-14 items-center gap-3 py-2">
            <span className="w-14 shrink-0 text-xs font-semibold text-gold">{r.kind}</span>
            <span className="min-w-0"><span className="block font-semibold group-hover:text-gold">{r.title}</span><span className="line-clamp-1 text-sm text-muted">{r.sub}</span></span>
          </Link>
        );
        return <li key={`${r.kind}-${r.href}-${r.title}`}>{inDialog ? <DialogClose asChild>{link}</DialogClose> : link}</li>;
      })}
    </ul>
  );
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const results = search(useDeferredValue(q), 12);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="flex size-11 items-center justify-center gap-2 text-silver hover:text-gold" aria-label="사이트 검색"><Search size={20} /></DialogTrigger>
      <DialogContent title="검색">
        <input type="search" autoFocus aria-label="검색어" className="field" placeholder="캐릭터, 동기, 공략, 용어" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="mt-3" aria-live="polite">
          {q.trim() === "" ? <p className="py-4 text-muted">한국어·영어·일본어 이름으로 찾을 수 있습니다. 단축키는 Ctrl+K입니다.</p>
            : results.length ? <><SearchResults results={results} inDialog /><DialogClose asChild><Link href={`/search/?q=${encodeURIComponent(q)}`} className="link mt-3 inline-block py-2">전체 결과 보기</Link></DialogClose></>
            : <p className="py-4 text-muted">‘{q}’에 맞는 항목이 없습니다. 더 짧은 단어로 찾아보세요.</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
