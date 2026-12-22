import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { MiniCharacter } from "@/components/character-card";
import { EvidenceNote } from "@/components/evidence";
import { PageHeader, Section } from "@/components/page";
import { banners, codes, freeRewards } from "@/data/banners";
import { motiveById, motiveName } from "@/data/motives";
import { BannerCountdown, PhaseGroup, RegionPicker } from "@/features/banners/countdown";
import { gachaRules } from "@/lib/gacha";
import { pageMeta } from "@/lib/site";
import { cn, pct } from "@/lib/utils";
import type { Banner } from "@/types/schema";

export const metadata = pageMeta("픽업 일정", "진행 중인 한정 공연과 독백, 남은 시간, 다음 픽업 일정과 확률.", "/banners/");
const typeLabel: Record<Banner["type"], string> = { "limited-character": "한정 캐릭터", "limited-motive": "한정 동기", "standard-character": "상설 캐릭터", "standard-motive": "상설 동기", beginner: "초보자" };
const certaintyLabel = { announced: "일정 발표됨", unconfirmed: "미확인", speculative: "추측" };

function BannerCard({ b }: { b: Banner }) {
  const rule = gachaRules[b.type];
  return (
    <article className="card flex h-full flex-col p-5">
      <p className="flex flex-wrap justify-between gap-2 text-sm text-silver"><span>{typeLabel[b.type]}</span><span className={b.certainty === "announced" ? "text-ok" : "text-warn"}>{certaintyLabel[b.certainty]}</span></p>
      <h3 className="mt-1 text-xl font-semibold">{b.nameKo}</h3>
      <div className="mt-3"><BannerCountdown banner={b} /></div>
      {b.startLocal && <p className="mt-1 text-sm text-muted">서버 시간 {b.startLocal.replace("T", " ").slice(0, 16)} ~ {b.endLocal ? b.endLocal.replace("T", " ") : "종료 시각 확인 중"}</p>}
      {b.featured.length > 0 && <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{b.featured.map((id) => <li key={id}><MiniCharacter id={id} sub="5성" /></li>)}</ul>}
      {b.rateUp4.length > 0 && <><p className="mt-3 text-sm text-silver">4성 확률 UP</p><ul className="mt-1 flex flex-wrap gap-x-5 gap-y-2">{b.rateUp4.map((id) => <li key={id}><MiniCharacter id={id} sub="4성" /></li>)}</ul></>}
      {b.featuredMotives.length > 0 && <ul className="mt-4 space-y-1">{b.featuredMotives.map((id) => <li key={id}><Link href={`/motives/${id}/`} className="link">{motiveName(motiveById.get(id)!)}</Link> <span className="text-sm text-muted">{motiveById.get(id)!.rarity}성</span></li>)}</ul>}
      {b.note && <p className="mt-4 text-sm text-text/85">{b.note}</p>}
      <p className="mt-3 text-sm text-muted">{rule.pity}회 확정{rule.base !== null && ` · 기본 ${pct(rule.base)}`}{rule.consolidated !== null && rule.consolidatedNote === null && ` · 종합 ${pct(rule.consolidated)}`}</p>
      <div className="mt-auto pt-3">{b.officialUrl && <a href={b.officialUrl} target="_blank" rel="noreferrer noopener" className="link inline-flex min-h-11 items-center gap-1 text-sm">공식 공지<ExternalLink size={13} aria-label="새 창" /></a>}<EvidenceNote evidence={b.evidence} /></div>
    </article>
  );
}

export default function Page() {
  const cards = Object.fromEntries(banners.map((b) => [b.id, <BannerCard key={b.id} b={b} />]));
  const limited = banners.filter((b) => b.startLocal);
  const planned = limited.filter((b) => b.certainty === "announced");
  const rumor = limited.filter((b) => b.certainty !== "announced");
  return (
    <>
      <PageHeader title="픽업 일정" lead="남은 시간은 선택한 서버 시간대로 계산합니다."><div className="mt-5"><RegionPicker /></div></PageHeader>
      <Section title="진행 중" id="now" className="mt-0"><PhaseGroup banners={limited} phases={["active"]} empty="진행 중인 한정 픽업이 없습니다." render={cards} /></Section>
      <Section title="예정: 일정이 발표된 픽업" id="next"><PhaseGroup banners={planned} phases={["upcoming"]} empty="발표된 다음 픽업이 없습니다." render={cards} /></Section>
      <Section title="예정: 미확인 정보" id="unconfirmed"><PhaseGroup banners={rumor} phases={["upcoming"]} empty="등록된 미확인 정보가 없습니다." render={cards} /><p className="mt-3 text-sm text-muted">유출이나 추측은 싣지 않습니다. 현재 추측 단계로 분류한 일정은 없습니다.</p></Section>
      <Section title="상시·초보자" id="standard"><div className="grid gap-4 md:grid-cols-3">{banners.filter((b) => !b.startLocal).map((b) => cards[b.id])}</div></Section>
      <Section title="지난 픽업" id="archive"><PhaseGroup banners={limited} phases={["ended"]} empty="아직 종료된 한정 픽업이 없습니다. 끝난 픽업은 이곳에 자동으로 보관됩니다." render={cards} /></Section>
      <Section title="무료 보상" id="rewards"><ul className="divide-y divide-line border-y border-line">{freeRewards.map((r) => <li key={r.title} className="py-3"><strong>{r.title}</strong><p className="text-text/85">{r.how}</p><EvidenceNote evidence={r.evidence} /></li>)}</ul></Section>
      <Section title="쿠폰 코드" id="codes">
        <ul className="divide-y divide-line border-y border-line">{codes.map((c) => { const dead = c.expires !== null && c.expires <= "2026-12-22"; return <li key={c.code} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]"><code className={cn("text-lg font-semibold", dead ? "text-muted line-through" : "text-gold")}>{c.code}</code><div><p>{c.reward} · {dead ? `${c.expires} 만료` : "종료일 미발표"}</p><EvidenceNote evidence={c.evidence} /></div></li>; })}</ul>
      </Section>
    </>
  );
}
