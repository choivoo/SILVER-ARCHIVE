"use client";
import Link from "next/link";
import { useState } from "react";
import { Chips } from "@/components/ui/fields";
import { guideCategoryLabel, guides, type GuideCategory } from "@/data/guides";
import { useQuery } from "@/lib/storage";
export function GuideBrowser() {
  const q = useQuery().get("c");
  const [pick, setPick] = useState<{ q: string | null; v: GuideCategory | null } | null>(null);
  const cat = pick && pick.q === q ? pick.v : q && q in guideCategoryLabel ? (q as GuideCategory) : null;
  const cats = Object.entries(guideCategoryLabel) as [GuideCategory, string][];
  return (
    <>
      <Chips label="분류" selected={cat ? [cat] : []} options={cats.map(([value, label]) => ({ value, label }))} onToggle={(v) => setPick({ q, v: v === cat ? null : v })} />
      {cats.filter(([c]) => !cat || c === cat).map(([c, label]) => <section key={c} className="mt-8"><h2 className="mb-2 text-xl font-semibold text-gold">{label}</h2><ul className="divide-y divide-line border-y border-line">{guides.filter((g) => g.category === c).map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}/`} className="group grid gap-x-6 py-4 sm:grid-cols-[18rem_1fr]"><span className="font-serif text-lg font-semibold group-hover:text-gold">{g.title}</span><span className="text-text/85">{g.summary}</span></Link></li>)}</ul></section>)}
    </>
  );
}
