import Link from "next/link";
import { notFound } from "next/navigation";
import { MiniCharacter, TeamRow } from "@/components/character-card";
import { EvidenceNote } from "@/components/evidence";
import { Missing, PageHeader, Section } from "@/components/page";
import { characterById, playable } from "@/data/characters";
import { teams } from "@/data/teams";
import { attributeLabel } from "@/data/terms";
import { enemies, enemyById, resistanceRule } from "@/data/world";
import { pageMeta } from "@/lib/site";
export const dynamicParams = false;
export const generateStaticParams = () => enemies.map(({ id }) => ({ id }));
type P = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: P) { const e = enemyById.get((await params).id); return e ? pageMeta(`${e.nameKo ?? e.nameEn} 공략`, `${e.nameKo ?? e.nameEn}의 내성 속성과 추천 파티.`, `/bosses/${e.id}/`) : {}; }
export default async function Page({ params }: P) {
  const e = enemyById.get((await params).id);
  if (!e) notFound();
  const good = teams.filter((t) => characterById.get(t.lead)!.attribute !== e.resistAttribute && t.members.every((m) => { const c = characterById.get(m)!; return c.role !== "breaker" || c.attribute !== e.resistAttribute; }));
  const seen = new Set<string>();
  const picks = good.filter((t) => !seen.has(t.lead) && seen.add(t.lead)).slice(0, 3);
  const avoid = playable.filter((c) => c.attribute === e.resistAttribute && (c.role === "dps" || c.role === "breaker"));
  return (
    <>
      <PageHeader title={e.nameKo ?? e.nameEn} crumbs={[{ href: "/bosses/", label: "보스" }]}><p className="font-display text-xl text-muted">{e.nameKo ? e.nameEn : "한국어 공식 명칭 확인 중"}</p></PageHeader>
      <dl className="grid gap-4 border-y border-line py-4 xs:grid-cols-3"><div><dt className="text-sm text-muted">높은 내성</dt><dd className="font-semibold">{e.resistAttribute ? `${attributeLabel[e.resistAttribute].ko} ${resistanceRule.resisted}%` : <Missing />}</dd></div><div><dt className="text-sm text-muted">나머지 속성 내성</dt><dd className="font-semibold">{resistanceRule.base}%</dd></div><div><dt className="text-sm text-muted">그로기 게이지</dt><dd className="font-semibold">{e.stunGauge ?? <Missing />}</dd></div></dl>
      <EvidenceNote evidence={e.evidence} />
      <Section title="공략" id="strategy"><ul className="list-disc space-y-2 pl-5 marker:text-gold">{e.strategy.map((s) => <li key={s}>{s}</li>)}</ul>
        <h3 className="mb-2 mt-6 font-semibold">모든 보스에 통하는 원칙</h3><ol className="list-decimal space-y-1.5 pl-5 marker:text-gold"><li>노란 섬광이 보이면 맞기 직전에 패링합니다. 그로기가 크게 쌓입니다.</li><li>제압 캐릭터로 그로기 게이지를 채웁니다.</li><li>그로기가 열리기 전에 버프를 걸고, 열리면 딜러로 처형을 넣습니다.</li><li>그로기가 끝나면 무리하지 말고 필살기를 다시 모읍니다.</li></ol><p className="mt-2"><Link className="link" href="/guides/combat-basics/">전투 훈련 가이드</Link></p></Section>
      <Section title="추천 파티" id="teams"><div className="space-y-4">{picks.map((t) => <article key={t.id} className="card p-5"><h3 className="mb-3 text-lg font-semibold"><Link className="hover:text-gold" href={`/teams/${t.id}/`}>{t.nameKo}</Link></h3><TeamRow members={t.members} /></article>)}</div><p className="mt-3 text-sm text-muted">내성에 걸리지 않는 편성을 고른 것이며, 실전 클리어 기록은 아닙니다.</p></Section>
      <Section title="피해야 할 캐릭터" id="avoid">{avoid.length ? <ul className="grid gap-3 xs:grid-cols-2 lg:grid-cols-4">{avoid.map((c) => <li key={c.id}><MiniCharacter id={c.id} /></li>)}</ul> : <p>해당하는 딜러나 제압 캐릭터가 없습니다.</p>}</Section>
    </>
  );
}
