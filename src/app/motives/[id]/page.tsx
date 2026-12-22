import Link from "next/link";
import { notFound } from "next/navigation";
import { MiniCharacter } from "@/components/character-card";
import { EvidenceNote, StatusBadge } from "@/components/evidence";
import { Missing, Notice, PageHeader, Section } from "@/components/page";
import { characterById } from "@/data/characters";
import { motiveById, motiveName, motives } from "@/data/motives";
import { identityLabel } from "@/data/terms";
import { BookmarkButton, OwnToggle } from "@/features/user-buttons";
import { MOTIVE_1_TO_80_OUNCE } from "@/lib/leveling";
import { pageMeta } from "@/lib/site";
import { num } from "@/lib/utils";

export const dynamicParams = false;
export const generateStaticParams = () => motives.map(({ id }) => ({ id }));
type P = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: P) {
  const m = motiveById.get((await params).id);
  return m ? pageMeta(`${motiveName(m)} — 효과와 추천 캐릭터`, `${motiveName(m)}${m.nameEn ? `(${m.nameEn})` : ""}의 효과, 추천 캐릭터, 뽑기 가치.`, `/motives/${m.id}/`) : {};
}
export default async function Page({ params }: P) {
  const m = motiveById.get((await params).id);
  if (!m) notFound();
  const owner = m.signatureOf ? characterById.get(m.signatureOf) : undefined;
  const budget = (owner?.motives.budget ?? []).filter((b) => b.id !== m.id);
  return (
    <>
      <PageHeader title={motiveName(m)} crumbs={[{ href: "/motives/", label: "동기" }]}>
        {m.nameKo && m.nameEn && <p className="font-display text-xl text-muted">{m.nameEn}</p>}
        {!m.nameKo && <p className="mt-1 text-sm text-muted">한국어 공식 명칭 확인 중</p>}
        <div className="mt-4 flex flex-wrap gap-2"><OwnToggle kind="ownedMotives" id={m.id} /><BookmarkButton href={`/motives/${m.id}/`} /></div>
      </PageHeader>
      {m.availability === "upcoming" && <Notice tone="warn">출시 전 동기입니다. 수치가 바뀔 수 있습니다.</Notice>}
      <dl className="mt-4 grid grid-cols-1 gap-4 border-y border-line py-4 xs:grid-cols-2 lg:grid-cols-4">
        {([["등급", m.rarity ? `${m.rarity}성` : <Missing key="1" />], ["클래스", m.identity ? identityLabel[m.identity] : <Missing key="2" />], ["획득 방법", m.acquisition ?? <Missing key="3" />], ["기초 능력치", m.baseStats ? `공격력 ${m.baseStats.atk} · HP ${m.baseStats.hp}` : <Missing key="4" />], ["출시 버전", `v${m.releaseVersion}`]] as [string, React.ReactNode][]).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}
      </dl>
      <EvidenceNote evidence={m.evidence} />
      <Section title="효과" id="effects">
        {m.effects.length ? <ul className="space-y-3">{m.effects.map((e, i) => <li key={i} className="card p-4"><p className="flex flex-wrap items-baseline gap-x-3"><span className="text-muted">{e.label}</span><strong className="text-lg">{e.value}</strong>{e.rank && <span className="text-sm text-gold">{e.rank}</span>}<StatusBadge status={e.evidence.status} /></p><EvidenceNote evidence={e.evidence} /></li>)}</ul> : <p><Missing>효과 문구를 뒷받침할 자료가 부족합니다.</Missing></p>}
      </Section>
      <Section title="추천 캐릭터" id="users">{m.recommendedFor.length ? <ul className="grid gap-3 xs:grid-cols-2 lg:grid-cols-4">{m.recommendedFor.map((id) => <li key={id}><MiniCharacter id={id} /></li>)}</ul> : <Missing>데이터 부족</Missing>}</Section>
      {m.guide && owner && (
        <Section title={`${owner.nameKo} 전용 동기 가이드`} id="guide">
          <dl className="space-y-4">{([["시너지", m.guide.synergy], ["투자 효율", m.guide.efficiency], ["뽑아야 할까", m.guide.pullAdvice], ["전제 조건", m.guide.assumptions]] as const).map(([k, v]) => <div key={k} className="grid gap-1 border-b border-line pb-4 sm:grid-cols-[8rem_1fr]"><dt className="font-semibold text-gold">{k}</dt><dd>{v}</dd></div>)}</dl>
          <h3 className="mb-2 mt-5 font-semibold">대안</h3>
          {budget.length ? <ul className="space-y-1.5">{budget.map((b) => <li key={b.id}><Link className="link" href={`/motives/${b.id}/`}>{motiveName(motiveById.get(b.id)!)}</Link> <span className="text-text/85">{b.reason}</span></li>)}</ul> : <Missing>데이터 부족</Missing>}
        </Section>
      )}
      <Section title="강화 비용" id="cost"><p>1레벨에서 80레벨까지 온스 {num(MOTIVE_1_TO_80_OUNCE)}개가 듭니다. 돌파 재료는 별도이며 동기별 목록을 확인하지 못했습니다. <Link className="link" href="/tools/upgrade/">육성 계산기</Link></p></Section>
    </>
  );
}
