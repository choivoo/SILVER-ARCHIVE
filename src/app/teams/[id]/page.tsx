import Link from "next/link";
import { notFound } from "next/navigation";
import { TeamRow } from "@/components/character-card";
import { EvidenceNote } from "@/components/evidence";
import { PageHeader, Section } from "@/components/page";
import { buttonVariants } from "@/components/ui/button";
import { characterById } from "@/data/characters";
import { rotations, teamById, teams } from "@/data/teams";
import { actionLabel, attributeLabel, playstyleLabel } from "@/data/terms";
import { enemies } from "@/data/world";
import { BookmarkButton, ShareButton } from "@/features/user-buttons";
import { encodeRotation, generateRotation } from "@/lib/rotation";
import { pageMeta } from "@/lib/site";
import { encodeTeam } from "@/lib/team";

export const dynamicParams = false;
export const generateStaticParams = () => teams.map(({ id }) => ({ id }));
type P = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: P) { const t = teamById.get((await params).id); return t ? pageMeta(`${t.nameKo} 파티`, t.synergy, `/teams/${t.id}/`) : {}; }
const dif = { easy: "쉬움", normal: "보통", hard: "어려움", unknown: "데이터 부족" };

export default async function Page({ params }: P) {
  const t = teamById.get((await params).id);
  if (!t) notFound();
  const lead = characterById.get(t.lead)!;
  const rot = rotations.find((r) => r.id === t.rotationId);
  const steps = rot?.steps ?? generateRotation(t.members);
  const bad = enemies.filter((e) => e.resistAttribute === lead.attribute);
  return (
    <>
      <PageHeader title={t.nameKo} crumbs={[{ href: "/teams/", label: "파티" }]} lead={t.synergy}><div className="mt-4 flex flex-wrap gap-2"><BookmarkButton href={`/teams/${t.id}/`} /><ShareButton path={`/teams/${t.id}/`} /><Link href={`/teams/builder/?t=${encodeTeam(t.members)}`} className={buttonVariants()}>빌더에서 수정</Link></div></PageHeader>
      <div className="card p-5"><TeamRow members={t.members} /></div>
      <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-line py-4 xs:grid-cols-2 lg:grid-cols-4">{([["중심", lead.nameKo], ["방식", playstyleLabel[t.playstyle]], ["난도", dif[t.difficulty]], ["추천 주체", t.origin === "in-game" ? "게임 내 추천" : "커뮤니티"], ["필요한 동기", t.requiredMotives]]).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
      <EvidenceNote evidence={t.evidence} />
      <Section title={rot ? "사이클" : "사이클 초안"} id="rotation">
        {!rot && <p className="mb-3 text-muted">검증된 순서가 없어 역할에 맞춰 자동으로 만든 초안입니다. 실전 검증이 필요합니다.</p>}
        <ol className="space-y-2">{steps.map((s, i) => <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-2"><span className="font-display text-lg leading-snug text-gold">{i + 1}</span><span><strong>{characterById.get(s.characterId)!.nameKo} {actionLabel[s.action]}</strong> <span className="text-text/85">{s.note}</span></span></li>)}</ol>
        <Link className="link mt-3 inline-block py-2" href={`/combat/rotations/?r=${encodeRotation(steps)}`}>사이클 편집기에서 열기</Link>
        {rot && <EvidenceNote evidence={rot.evidence} />}
      </Section>
      <Section title="대체 캐릭터" id="alts">{t.alternatives.length ? <ul className="divide-y divide-line border-y border-line">{t.alternatives.map((a) => <li key={a.slot + a.use} className="grid gap-1 py-3 sm:grid-cols-[16rem_1fr]"><span className="font-semibold">{characterById.get(a.slot)?.nameKo ?? a.slot} → {characterById.get(a.use)?.nameKo ?? a.use}</span><span className="text-text/85">{a.reason}</span></li>)}</ul> : <p className="text-muted">대체 자료가 부족합니다. 빌더에서 같은 역할의 캐릭터로 바꿔 분석해 보세요.</p>}</Section>
      <Section title="상성" id="matchup"><p>{attributeLabel[lead.attribute].ko} 내성이 높은 보스에게는 불리합니다: {bad.length ? bad.map((b, i) => <span key={b.id}>{i > 0 && ", "}<Link className="link" href={`/bosses/${b.id}/`}>{b.nameKo ?? b.nameEn}</Link></span>) : "해당 없음"}</p></Section>
    </>
  );
}
