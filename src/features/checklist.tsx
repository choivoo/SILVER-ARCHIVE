"use client";
import { EyeOff, Trash2 } from "lucide-react";
import { useState } from "react";
import { EvidenceNote } from "@/components/evidence";
import { Section } from "@/components/page";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/fields";
import { resets } from "@/data/banners";
import { checklistEvidence, checklistItems } from "@/data/checklist";
import { RegionPicker } from "@/features/banners/countdown";
import { useNow, useUserData } from "@/lib/storage";
import { countdown, dailyKey, formatKst, nextDailyReset, nextWeeklyReset, offsetOf, weeklyKey } from "@/lib/time";
import { cn } from "@/lib/utils";

type Cycle = "daily" | "weekly";
export function Checklist() {
  const now = useNow();
  const { data, update } = useUserData();
  const [text, setText] = useState("");
  const [cycle, setCycle] = useState<Cycle>("daily");
  if (!now) return <div className="skeleton h-96" aria-label="불러오는 중" />;
  const off = offsetOf(data.region);
  const cl = data.checklist;
  const keys = { dailyKey: dailyKey(now, off), weeklyKey: weeklyKey(now, off) };
  const all = [...checklistItems, ...cl.custom.map((c) => ({ ...c, tip: "" }))];
  const cycleOf = (id: string) => all.find((x) => x.id === id)?.cycle;
  // 저장된 주기와 지금 주기가 다르면 그 주기의 완료 표시는 지난 것이다.
  const done = cl.done.filter((id) => (cycleOf(id) === "daily" ? cl.dailyKey === keys.dailyKey : cl.weeklyKey === keys.weeklyKey));
  const save = (p: Partial<typeof cl>) => update((d) => ({ checklist: { ...d.checklist, done, ...keys, ...p } }));
  const render = (c: Cycle, title: string, at: Date) => {
    const items = all.filter((x) => x.cycle === c && !cl.hidden.includes(x.id));
    const n = items.filter((x) => done.includes(x.id)).length;
    return (
      <section aria-labelledby={`cl-${c}`}>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4"><h2 id={`cl-${c}`} className="text-2xl font-semibold">{title} <span className="font-sans text-base text-muted">{n}/{items.length}</span></h2><p className="text-sm text-muted">초기화까지 <strong className="tabular-nums text-gold">{countdown(at.getTime() - now.getTime())}</strong></p></div>
        <p className="mb-3 text-sm text-muted">{formatKst(at)} (한국 시각)</p>
        <ul className="divide-y divide-line border-y border-line">{items.map((x) => { const on = done.includes(x.id); const mine = cl.custom.some((k) => k.id === x.id); return (
          <li key={x.id} className="flex items-center gap-2"><label className="flex min-h-14 flex-1 cursor-pointer items-center gap-3 py-2"><input type="checkbox" className="size-5 shrink-0 accent-gold" checked={on} onChange={() => save({ done: on ? done.filter((k) => k !== x.id) : [...done, x.id] })} /><span><span className={cn("font-medium", on && "text-muted line-through")}>{x.text}</span>{x.tip && <span className="block text-sm text-muted">{x.tip}</span>}</span></label>
            <Button size="icon" variant="ghost" aria-label={`${x.text} ${mine ? "삭제" : "숨기기"}`} onClick={() => (mine ? save({ custom: cl.custom.filter((k) => k.id !== x.id), done: done.filter((k) => k !== x.id) }) : save({ hidden: [...cl.hidden, x.id] }))}>{mine ? <Trash2 size={16} /> : <EyeOff size={16} />}</Button></li>
        ); })}</ul>
        {items.length > 0 && n === items.length && <p className="mt-2 text-ok">{c === "daily" ? "오늘" : "이번 주"} 할 일을 모두 마쳤습니다.</p>}
      </section>
    );
  };
  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2">{render("daily", "일일", nextDailyReset(now, off))}{render("weekly", "주간", nextWeeklyReset(now, off))}</div>
      <EvidenceNote evidence={checklistEvidence} className="mt-3" />
      <Section title="내 항목 추가" id="custom">
        <form className="grid items-end gap-3 sm:grid-cols-[1fr_9rem_auto]" onSubmit={(e) => { e.preventDefault(); const t = text.trim(); if (!t || cl.custom.length >= 50) return; save({ custom: [...cl.custom, { id: `c-${crypto.randomUUID()}`, text: t.slice(0, 80), cycle }] }); setText(""); }}>
          <div><label htmlFor="ci" className="mb-1.5 block text-sm font-semibold text-silver">할 일</label><input id="ci" className="field" maxLength={80} value={text} onChange={(e) => setText(e.target.value)} placeholder="예: 장비 파밍 3회" /></div>
          <SelectField label="주기" value={cycle} onChange={setCycle} options={[{ value: "daily", label: "일일" }, { value: "weekly", label: "주간" }]} /><Button type="submit" variant="primary" disabled={!text.trim()}>추가</Button>
        </form>
        {cl.hidden.length > 0 && <Button variant="ghost" size="sm" className="mt-3" onClick={() => save({ hidden: [] })}>숨긴 항목 {cl.hidden.length}개 다시 보기</Button>}
      </Section>
      <Section title="초기화 기준" id="reset"><p className="mb-4">매일 04:00, 매주 월요일 04:00 (서버 시간)에 초기화됩니다. 서버를 바꾸면 남은 시간도 바뀝니다.</p><RegionPicker /><EvidenceNote evidence={resets.evidence} /></Section>
    </>
  );
}
