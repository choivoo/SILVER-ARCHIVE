import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CharacterCard, MiniCharacter, TeamRow, TierMark } from "@/components/character-card";
import { EvidenceNote, StatusBadge } from "@/components/evidence";
import { Emblem } from "@/components/emblem";
import { Section } from "@/components/page";
import { buttonVariants } from "@/components/ui/button";
import { banners } from "@/data/banners";
import { characterById } from "@/data/characters";
import { guides } from "@/data/guides";
import { teamById } from "@/data/teams";
import { tierLists, tierMeta } from "@/data/tiers";
import { updates } from "@/data/updates";
import { BannerCountdown } from "@/features/banners/countdown";
import { Skyline } from "@/features/home/skyline";
import { cn } from "@/lib/utils";

const more = (href: string, label: string) => <Link href={href} className="link inline-flex min-h-11 items-center gap-1 text-sm">{label}<ArrowRight size={15} aria-hidden /></Link>;

export default function Home() {
  const banner = banners[0]!;
  const lead = characterById.get(banner.featured[0]!)!;
  const patch = updates.find((u) => u.kind === "game")!;
  const jsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: "실버 아카이브", inLanguage: "ko", about: { "@type": "VideoGame", name: "Silver Palace", alternateName: "실버 팰리스" } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="relative -mx-4 -mt-8 overflow-hidden border-b border-line px-4 pb-10 pt-12 sm:-mt-10 sm:pb-14 sm:pt-16">
        <Skyline className="absolute inset-0 -z-10 size-full" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-[2rem] font-semibold leading-tight sm:text-5xl">실버니아의 사건을<br />푸는 가장 빠른 길</h1>
            <p className="mt-4 max-w-lg text-lg text-text/90">실버 팰리스 1.0의 캐릭터, 파티, 뽑기 확률을 한곳에 정리했습니다. 모든 정보에 출처와 확인 상태를 적었습니다.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/guides/beginner/" className={buttonVariants({ variant: "primary" })}>초보자 가이드 읽기</Link>
              <Link href="/tools/gacha/" className={cn(buttonVariants(), "bg-ink/60")}>뽑기 확률 계산</Link>
            </div>
          </div>
          <div className="rounded-md border border-gold/60 bg-ink/85 p-5 sm:p-6">
            <div className="flex items-center gap-5">
              <Emblem character={lead} className="w-24 shrink-0 sm:w-32" />
              <div className="min-w-0">
                <p className="text-sm text-silver">진행 중인 한정 공연</p>
                <h2 className="text-2xl font-semibold">「{banner.nameKo}」</h2>
                <p className="mt-1">픽업 5성 <Link href={`/characters/${lead.id}/`} className="link font-semibold">{lead.nameKo}</Link></p>
              </div>
            </div>
            <div className="mt-5 border-t border-line pt-4"><BannerCountdown banner={banner} large /></div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">{more("/banners/", "픽업 일정 전체")}<span className="text-sm text-muted">아시아 서버 기준 <StatusBadge status={banner.evidence.status} /></span></div>
          </div>
        </div>
      </section>

      <nav aria-label="실버 아카이브 핵심 도구 바로가기" className="mt-7" >
        <h2 className="mb-3 text-lg font-semibold text-gold">빠른 공략 도구</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {([
            ["/characters/", "캐릭터 도감", "육성·장비 비교"],
            ["/teams/recommend/", "파티 추천", "보유 캐릭터 기준"],
            ["/tools/damage/", "피해량 계산", "버프·내성 분석"],
            ["/tools/gacha/", "뽑기 계산", "확률·천장 확인"],
            ["/map/", "탐험 지도", "수집 진행도"],
            ["/guides/", "초보자 공략", "성장·전투 가이드"],
          ] as const).map(([href, title, desc]) => (
            <li key={href}><Link href={href} className="card group flex min-h-28 flex-col justify-center gap-1 p-4 hover:border-gold focus-visible:outline-gold">
              <span className="font-semibold text-text group-hover:text-gold">{title}</span>
              <span className="text-xs text-muted">{desc}</span>
              <ArrowRight size={16} className="mt-1 text-gold" aria-hidden />
            </Link></li>
          ))}
        </ul>
      </nav>

      <Section title="처음 왔다면" id="start" action={more("/guides/", "모든 공략")}>
        <ol className="grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {["first-day", "no-reroll", "combat-basics", "resources"].map((slug) => {
            const g = guides.find((x) => x.slug === slug)!;
            return <li key={slug} className="bg-panel"><Link href={`/guides/${slug}/`} className="group block h-full p-5 hover:bg-card"><h3 className="text-lg font-semibold group-hover:text-gold">{g.title}</h3><p className="mt-1.5 text-sm text-muted">{g.summary}</p></Link></li>;
          })}
        </ol>
      </Section>

      <Section title="티어표" id="tier" action={more("/tier-list/", "평가 근거 보기")}>
        <div className="card divide-y divide-line">
          {(["S", "A"] as const).map((tier) => (
            <div key={tier} className="grid gap-4 p-4 sm:grid-cols-[3rem_1fr]">
              <TierMark tier={tier} />
              <ul className="grid grid-cols-1 gap-3 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">{tierLists[0]!.entries.filter((e) => e.tier === tier).map((e) => <li key={e.characterId}><MiniCharacter id={e.characterId} /></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">v{tierMeta.version} · {tierMeta.evaluatedAt} 평가 · 출시 8일 차 자료라 바뀔 수 있습니다.</p>
      </Section>

      <Section title="추천 파티" id="teams" action={more("/teams/", "파티 전체")}>
        <div className="grid gap-4 lg:grid-cols-3">
          {["cinderella-core", "detective-stun", "rex-fulmen"].map((id) => {
            const t = teamById.get(id)!;
            return <article key={id} className="card p-5"><h3 className="text-lg font-semibold"><Link href={`/teams/${id}/`} className="hover:text-gold">{t.nameKo}</Link></h3><p className="mb-4 mt-1 text-sm text-muted">{t.synergy}</p><ul className="grid grid-cols-1 gap-3 xs:grid-cols-2">{t.members.map((m) => <li key={m}><MiniCharacter id={m} /></li>)}</ul></article>;
          })}
        </div>
      </Section>

      <Section title="많이 찾는 캐릭터 공략" id="chars" action={more("/characters/", "캐릭터 전체")}>
        <ul className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">{["cinderella", "detective", "tinsley", "gratia", "rex", "cynthia-ii"].map((id) => <li key={id}><CharacterCard character={characterById.get(id)!} /></li>)}</ul>
      </Section>

      <div className="grid gap-x-10 lg:grid-cols-2">
        <Section title="최신 게임 소식" id="patch" action={more("/updates/", "전체 기록")}>
          <article className="card p-5"><p className="text-sm text-muted">{patch.date} · v{patch.version}</p><h3 className="mt-1 text-lg font-semibold">{patch.title}</h3><ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-gold">{patch.items.map((i) => <li key={i}>{i}</li>)}</ul><EvidenceNote evidence={patch.evidence} className="mt-3" /></article>
        </Section>
        <Section title="새로 정리한 내용" id="new">
          <ul className="divide-y divide-line border-y border-line">
            {[["/map/", "탐험 지도", "구역별 금고 번호와 리버사이드 퍼즐을 체크하세요."], ["/teams/recommend/", "보유 캐릭터로 파티 추천", "가진 캐릭터만 골라 4인 편성을 찾아 줍니다."], ["/tools/damage/", "피해량 계산기", "버프와 내성을 넣어 사이클 피해를 비교합니다."], ["/bosses/", "보스 내성표", "보스 10종의 내성 속성과 피해야 할 파티."]].map(([href, t, d]) => (
              <li key={href}><Link href={href!} className="group block py-3"><span className="font-semibold group-hover:text-gold">{t}</span><span className="block text-sm text-muted">{d}</span></Link></li>
            ))}
          </ul>
        </Section>
      </div>
      <Section title="4인 파티의 기본" id="roles"><p className="mb-4 max-w-2xl text-muted">딜러, 제압, 서포터, 생존을 한 명씩 채우면 대부분의 콘텐츠를 진행할 수 있습니다.</p><div className="card p-5"><TeamRow members={["detective", "captain-kaboom", "cynthia-ii", "firtho"]} /></div></Section>
    </>
  );
}
