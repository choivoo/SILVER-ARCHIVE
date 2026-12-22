"use client";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/page";
import { TeamSlots } from "@/features/teams/slots";
import { ShareButton } from "@/features/user-buttons";
import { analyzeTeam, decodeTeam, encodeTeam, type Verdict } from "@/lib/team";
import { useMounted, useQuery, useUserData } from "@/lib/storage";

const mark: Record<Verdict, { label: string; cls: string }> = { good: { label: "좋음", cls: "text-ok" }, ok: { label: "참고", cls: "text-silver" }, warn: { label: "주의", cls: "text-warn" } };
export function TeamBuilder() {
  const query = useQuery().get("t");
  const [draft, setDraft] = useState<(string | null)[] | null>(null);
  const [mine, setMine] = useState(false);
  const { data } = useUserData();
  const mounted = useMounted();
  const slots = draft ?? decodeTeam(query);
  const ids = slots.filter((x): x is string => !!x);
  const findings = analyzeTeam(ids);
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label className="inline-flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-gold" checked={mine} onChange={(e) => setMine(e.target.checked)} />보유한 캐릭터만 보기{mounted && ` (${data.ownedCharacters.length}명)`}</label>
        <Button size="sm" onClick={() => setDraft([null, null, null, null])}>비우기</Button>
      </div>
      <TeamSlots slots={slots} onChange={setDraft} ownedOnly={mine ? data.ownedCharacters : undefined} />
      {ids.length > 0 && <div className="mt-4 flex flex-wrap gap-3"><ShareButton path={`/teams/builder/?t=${encodeTeam(slots)}`} label="편성 링크 복사" /><Link href={`/combat/rotations/?t=${encodeTeam(slots)}`} className={buttonVariants()}>이 파티로 사이클 만들기</Link></div>}
      <Section title="시너지 분석" id="analysis">
        {findings.length ? <ul className="divide-y divide-line border-y border-line" aria-live="polite">{findings.map((f, i) => <li key={i} className="grid gap-x-4 py-3 sm:grid-cols-[3rem_9rem_1fr]"><span className={`font-semibold ${mark[f.verdict].cls}`}>{mark[f.verdict].label}</span><span className="font-semibold">{f.topic}</span><span className="text-text/90">{f.text}</span></li>)}</ul>
          : <p className="text-muted">캐릭터를 고르면 역할, 생존, 공명, 버프 방향을 분석합니다.</p>}
        <p className="mt-3 text-sm text-muted">역할과 스킬 설명으로 판단한 정성 분석입니다. 피해량 점수는 근거가 없어 표시하지 않습니다.</p>
      </Section>
    </>
  );
}
