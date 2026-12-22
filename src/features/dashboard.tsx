"use client";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Section } from "@/components/page";
import { Button, buttonVariants } from "@/components/ui/button";
import { NumberField } from "@/components/ui/fields";
import { characterById, playable } from "@/data/characters";
import { motiveById, motiveName, motives } from "@/data/motives";
import { teams } from "@/data/teams";
import { pois } from "@/data/world";
import { planDraws } from "@/lib/gacha";
import { searchIndex } from "@/lib/search";
import { defaultUserData, parseStored, serialize, useMounted, useUserData, writeUserData } from "@/lib/storage";
import { cn, num } from "@/lib/utils";

export function Dashboard() {
  const mounted = useMounted();
  const { data, toggle, update } = useUserData();
  const [goal, setGoal] = useState("");
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  if (!mounted) return <div className="skeleton h-96" aria-label="불러오는 중" />;
  const chars = data.ownedCharacters.filter((id) => characterById.has(id));
  const mots = data.ownedMotives.filter((id) => motiveById.has(id));
  const ready = teams.filter((t) => t.members.every((m) => chars.includes(m)));
  const draws = planDraws({ crystals: data.resources.crystals, tickets: data.resources.tickets, expectedCrystals: 0, expectedTickets: 0, purchasedCrystals: 0 });
  const chip = (on: boolean) => cn("min-h-11 rounded-[4px] border px-3 text-sm", on ? "border-gold bg-gold font-semibold text-ink" : "border-line hover:border-gold");
  const titleOf = (href: string) => searchIndex.find((s) => s.href === href)?.title ?? href;
  const load = async (f: File | undefined) => {
    if (!f) return;
    if (f.size > 1_000_000) return setMsg("파일이 너무 큽니다. 이 사이트에서 내보낸 백업 파일인지 확인하세요.");
    const text = await f.text();
    try {
      const raw = JSON.parse(text) as { version?: unknown; data?: unknown };
      if (typeof raw.version !== "number" || typeof raw.data !== "object" || raw.data === null) throw new Error();
      writeUserData(parseStored(text));
      setMsg("백업을 불러왔습니다.");
    } catch { setMsg("백업 파일을 읽지 못했습니다. 기존 기록은 그대로입니다."); }
  };
  return (
    <>
      <dl className="grid gap-px overflow-hidden rounded border border-line bg-line xs:grid-cols-2 lg:grid-cols-4">{([["캐릭터", `${chars.length}/${playable.length}`], ["동기", `${mots.length}/${motives.length}`], ["지금 가능한 추천 파티", `${ready.length}개`], ["지도 진행", `${pois.filter((p) => data.collected.includes(p.id)).length}/${pois.length}`]]).map(([k, v]) => <div key={k} className="bg-panel p-4"><dt className="text-sm text-muted">{k}</dt><dd className="text-2xl font-semibold tabular-nums">{v}</dd></div>)}</dl>
      <Section title="보유 캐릭터" id="chars" action={<Link href="/teams/recommend/" className="link text-sm">이 캐릭터로 파티 추천</Link>}><div role="group" aria-label="보유 캐릭터" className="flex flex-wrap gap-2">{playable.map((c) => <button key={c.id} type="button" aria-pressed={chars.includes(c.id)} className={chip(chars.includes(c.id))} onClick={() => toggle("ownedCharacters", c.id)}>{c.nameKo}</button>)}</div>{ready.length > 0 && <p className="mt-3">편성 가능: {ready.slice(0, 5).map((t, i) => <span key={t.id}>{i > 0 && ", "}<Link className="link" href={`/teams/${t.id}/`}>{t.nameKo}</Link></span>)}</p>}</Section>
      <Section title="보유 동기" id="motives"><div role="group" aria-label="보유 동기" className="flex flex-wrap gap-2">{motives.map((m) => <button key={m.id} type="button" aria-pressed={mots.includes(m.id)} className={chip(mots.includes(m.id))} onClick={() => toggle("ownedMotives", m.id)}>{motiveName(m)}</button>)}</div></Section>
      <Section title="재화" id="res"><div className="grid gap-4 sm:grid-cols-3">{([["crystals", "리액터 결정"], ["tickets", "탄환"], ["ounce", "온스"]] as const).map(([k, l]) => <NumberField key={k} label={l} value={data.resources[k]} max={100000000} onChange={(v) => update((d) => ({ resources: { ...d.resources, [k]: v } }))} />)}</div><p className="mt-3">지금 바로 <strong className="text-gold">{num(draws.total)}회</strong> 뽑을 수 있습니다. <Link className="link" href="/tools/planner/">계획 세우기</Link></p></Section>
      <div className="grid gap-x-10 lg:grid-cols-2">
        <Section title="목표" id="goals">
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const t = goal.trim().slice(0, 120); if (!t || data.goals.length >= 100) return; update((d) => ({ goals: [...d.goals, { id: crypto.randomUUID(), text: t, done: false }] })); setGoal(""); }}><label className="flex-1"><span className="sr-only">새 목표</span><input className="field" maxLength={120} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="예: 신데렐라 60레벨" /></label><Button type="submit" variant="primary" disabled={!goal.trim()}>추가</Button></form>
          <ul className="mt-3 divide-y divide-line">{data.goals.map((g) => <li key={g.id} className="flex items-center"><label className="flex min-h-12 flex-1 cursor-pointer items-center gap-3"><input type="checkbox" className="size-5 accent-gold" checked={g.done} onChange={() => update((d) => ({ goals: d.goals.map((x) => (x.id === g.id ? { ...x, done: !x.done } : x)) }))} /><span className={cn(g.done && "text-muted line-through")}>{g.text}</span></label><Button size="icon" variant="ghost" aria-label={`${g.text} 삭제`} onClick={() => update((d) => ({ goals: d.goals.filter((x) => x.id !== g.id) }))}><Trash2 size={16} /></Button></li>)}</ul>
        </Section>
        <Section title="북마크" id="marks">{data.bookmarks.length ? <ul className="divide-y divide-line border-y border-line">{data.bookmarks.filter((h) => h.startsWith("/") && !h.startsWith("//")).map((h) => <li key={h} className="flex items-center justify-between"><Link href={h} className="link py-3">{titleOf(h)}</Link><Button size="icon" variant="ghost" aria-label={`${titleOf(h)} 북마크 해제`} onClick={() => toggle("bookmarks", h)}><Trash2 size={16} /></Button></li>)}</ul> : <p className="text-muted">캐릭터, 동기, 파티, 공략 페이지의 북마크 버튼을 누르면 여기에 모입니다.</p>}</Section>
      </div>
      <Section title="백업" id="backup">
        <p className="mb-3">기록은 이 브라우저에만 있습니다. 기기를 바꾸거나 방문 기록을 지우기 전에 파일로 내보내세요.</p>
        <div className="flex flex-wrap gap-3"><a className={buttonVariants()} download="silver-archive-backup.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(serialize(data))}`}>파일로 내보내기</a><Button onClick={() => file.current?.click()}>백업 불러오기</Button><input ref={file} type="file" accept="application/json" className="sr-only" tabIndex={-1} aria-label="백업 파일" onChange={(e) => { void load(e.target.files?.[0]); e.target.value = ""; }} />
          {confirm ? <span className="flex flex-wrap items-center gap-2"><span>모든 기록을 지울까요?</span><Button className="border-bad text-bad" onClick={() => { writeUserData(defaultUserData); setConfirm(false); setMsg("기록을 모두 지웠습니다."); }}>모두 지우기</Button><Button variant="ghost" onClick={() => setConfirm(false)}>취소</Button></span> : <Button variant="ghost" onClick={() => setConfirm(true)}>기록 초기화</Button>}</div>
        <p role="status" className="mt-3 text-gold">{msg}</p>
      </Section>
    </>
  );
}
