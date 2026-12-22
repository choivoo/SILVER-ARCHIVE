import Link from "next/link";
import { notFound } from "next/navigation";
import { TierMark, MiniCharacter, TeamRow } from "@/components/character-card";
import { AttributeIcon, Emblem } from "@/components/emblem";
import { EvidenceNote, StatusBadge } from "@/components/evidence";
import { Missing, Notice, PageHeader, Section } from "@/components/page";
import { Accordion } from "@/components/ui/accordion";
import { characterById, characters } from "@/data/characters";
import { equipmentById, setName } from "@/data/equipment";
import { motiveById, motiveName } from "@/data/motives";
import { rotations, teams } from "@/data/teams";
import { tierLists } from "@/data/tiers";
import { actionLabel, attributeLabel, identityLabel, playstyleLabel, roleLabel } from "@/data/terms";
import { enemies } from "@/data/world";
import { BookmarkButton, OwnToggle } from "@/features/user-buttons";
import { encodeRotation } from "@/lib/rotation";
import { pageMeta } from "@/lib/site";
import { num } from "@/lib/utils";
import type { InvestmentTier, Rotation } from "@/types/schema";

export const dynamicParams = false;
export const generateStaticParams = () => characters.map(({ id }) => ({ id }));
type P = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: P) {
  const c = characterById.get((await params).id);
  return c ? pageMeta(`${c.nameKo} 공략 — 빌드·파티·사이클`, `${c.nameKo}(${c.nameEn}) ${c.summary}`, `/characters/${c.id}/`) : {};
}

const investLabel: Record<InvestmentTier, string> = { f2p: "무과금", low: "저투자", mid: "중투자", high: "고투자" };
const depLabel = { low: "낮음", medium: "보통", high: "높음", unknown: "데이터 부족" };
const difLabel = { easy: "쉬움", normal: "보통", hard: "어려움", unknown: "데이터 부족" };
const slotLabel = { basic: "기본·차지 공격", skill: "스킬", ultimate: "필살기", assault: "기습기", passive: "패시브", psyche: "자질" };

function RotationSteps({ rotation: r }: { rotation: Rotation }) {
  return (
    <div className="card p-5">
      <h3 className="text-lg font-semibold">{r.nameKo}</h3>
      <ol className="mt-3 space-y-2">{r.steps.map((s, i) => (
        <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-2"><span className="font-display text-lg leading-snug text-gold">{i + 1}</span><span><strong>{characterById.get(s.characterId)?.nameKo} {actionLabel[s.action]}</strong> <span className="text-text/85">{s.note}</span></span></li>
      ))}</ol>
      <p className="mt-4 text-sm"><strong className="text-silver">끊겼을 때</strong> {r.recovery}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm marker:text-gold">{r.tips.map((t) => <li key={t}>{t}</li>)}</ul>
      <Link href={`/combat/rotations/?r=${encodeRotation(r.steps)}`} className="link mt-3 inline-block py-2 text-sm">사이클 편집기에서 열기</Link>
      <EvidenceNote evidence={r.evidence} />
    </div>
  );
}

export default async function Page({ params }: P) {
  const c = characterById.get((await params).id);
  if (!c) notFound();
  const a = attributeLabel[c.attribute];
  const inTeams = teams.filter((t) => t.members.includes(c.id)).sort((x, y) => Number(y.lead === c.id) - Number(x.lead === c.id));
  const placements = tierLists.flatMap((l) => l.entries.filter((e) => e.characterId === c.id).map((e) => ({ ...e, list: l })));
  const rots = (["beginner", "advanced"] as const).map((level) => ({ level, r: rotations.find((r) => r.characterId === c.id && r.level === level) }));
  const badBosses = c.role === "dps" || c.role === "breaker" ? enemies.filter((e) => e.resistAttribute === c.attribute) : [];
  const recs = (label: string, rows: { id: string; reason: string }[]) => (
    <div><h3 className="mb-2 font-sans text-sm font-semibold text-silver">{label}</h3>
      {rows.length ? <ul className="space-y-3">{rows.map((r) => { const m = motiveById.get(r.id)!; return <li key={r.id}><Link href={`/motives/${r.id}/`} className="link font-semibold">{motiveName(m)}</Link> <span className="text-sm text-muted">{m.rarity ? `${m.rarity}성` : "등급 확인 중"}</span><span className="block text-text/85">{r.reason}</span></li>; })}</ul> : <Missing>데이터 부족</Missing>}
    </div>
  );
  const toc = [["overview", "개요"], ["skills", "스킬"], ["motives", "동기"], ["gear", "장비"], ["teams", "파티"], ["rotation", "사이클"], ["invest", "투자"], ["matchup", "상성"], ["sources", "출처"]];
  return (
    <>
      <PageHeader title={c.nameKo} crumbs={[{ href: "/characters/", label: "캐릭터" }]}>
        <p className="font-display text-xl text-muted">{c.nameEn}{c.nameJa && <span lang="ja" className="ml-3 font-sans text-base">{c.nameJa}</span>}</p>
      </PageHeader>
      <div className="grid gap-8 md:grid-cols-[15rem_1fr]">
        <div>
          <Emblem character={c} className="mx-auto w-48 md:w-full" />
          <div className="mt-4 flex flex-wrap justify-center gap-2"><OwnToggle kind="ownedCharacters" id={c.id} /><BookmarkButton href={`/characters/${c.id}/`} /></div>
        </div>
        <div>
          {c.availability === "upcoming" && <div className="mb-4"><Notice tone="warn">아직 출시되지 않았습니다. {c.availableFrom} 등장 예정이며 아래 내용은 출시 전 정보입니다.</Notice></div>}
          <p className="font-serif text-xl leading-relaxed">{c.summary}</p>
          <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 border-y border-line py-4 xs:grid-cols-2 lg:grid-cols-3">
            {([
              ["등급", <span key="r" className={c.rarity === 5 ? "text-gold" : "text-silver"}>{"★".repeat(c.rarity)} {c.rarity}성</span>],
              ["속성", <span key="a" className="inline-flex items-center gap-1.5"><AttributeIcon attribute={c.attribute} />{a.ko} ({a.en})</span>],
              ["전투 역할", `${playstyleLabel[c.playstyle]} ${roleLabel[c.role]}`],
              ["클래스(신분)", c.identity ? identityLabel[c.identity] : <Missing key="i" />],
              ["직함", c.epithet ?? <Missing key="e" />],
              ["출시", `v${c.releaseVersion} · ${c.availableFrom}`],
              ["동기 의존도", depLabel[c.motiveDependency]], ["조작 난도", difLabel[c.difficulty]],
              ["획득 방법", c.acquisition],
            ] as [string, React.ReactNode][]).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}
          </dl>
          <nav aria-label="이 페이지의 목차" className="mt-4 flex flex-wrap gap-x-4">{toc.map(([id, l]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm text-silver hover:text-gold">{l}</a>)}</nav>
        </div>
      </div>

      <aside aria-label="캐릭터 공략 빠른 이동" className="card mt-8 p-4 sm:p-5"><h2 className="mb-3 text-lg font-semibold text-gold">캐릭터 육성 빠른 이동</h2><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">{[["skills","스킬 강화"],["motives","전용 동기"],["gear","장비 세팅"],["teams","추천 파티"],["rotation","전투 사이클"]].map(([id,label]) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center justify-center rounded border border-line bg-panel px-3 py-2 text-center text-sm hover:border-gold hover:text-gold">{label}</a>)}</div><p className="mt-3 text-xs text-muted">추천은 투자 수준과 보유 장비에 따라 달라질 수 있으며, 자료의 검증 상태를 함께 확인하세요.</p></aside>

      <Section title="한눈에 보는 평가" id="overview">
        <p className="max-w-3xl text-lg">{c.verdict}</p>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div><h3 className="mb-2 font-semibold text-ok">장점</h3><ul className="list-disc space-y-1.5 pl-5 marker:text-ok">{c.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <div><h3 className="mb-2 font-semibold text-bad">단점</h3><ul className="list-disc space-y-1.5 pl-5 marker:text-bad">{c.weaknesses.map((s) => <li key={s}>{s}</li>)}</ul></div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div><h3 className="mb-2 font-semibold">환경별 티어</h3>{placements.length ? <ul className="divide-y divide-line border-y border-line">{placements.map((p) => <li key={p.list.id} className="grid grid-cols-[6rem_3rem_1fr] items-start gap-2 py-2"><span>{p.list.nameKo}</span><TierMark tier={p.tier} /><span className="text-sm text-text/85">{p.reason}</span></li>)}</ul> : <Missing>평가 자료 부족</Missing>}</div>
          <div><h3 className="mb-2 font-semibold">80레벨 기초 능력치</h3>
            {c.stats ? <><dl className="grid grid-cols-3 border-y border-line py-3 text-center">{([["HP", c.stats.hp], ["공격력", c.stats.atk], ["방어력", c.stats.def]] as const).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="text-2xl font-semibold tabular-nums">{num(v)}</dd></div>)}</dl><EvidenceNote evidence={c.stats.evidence} /></> : <p><Missing>자료가 없거나 서로 충돌해 표시하지 않습니다.</Missing></p>}
          </div>
        </div>
      </Section>

      <Section title="스킬 설명과 우선순위" id="skills">
        {c.skills.length ? <Accordion defaultOpen={["0"]} items={c.skills.map((s, i) => ({ id: String(i), title: <span className="flex flex-wrap items-center gap-2"><span className="text-gold">{slotLabel[s.slot]}</span>{s.name && <span>{s.name}</span>}<StatusBadge status={s.evidence.status} /></span>, body: <><p>{s.description}</p><EvidenceNote evidence={s.evidence} /></> }))} />
          : <Notice>스킬 설명을 뒷받침할 자료가 아직 부족합니다. 게임 내 스킬 화면을 확인하세요.</Notice>}
        <h3 className="mb-2 mt-6 font-semibold">강화 순서</h3>
        {c.skillPriority ? <><ol className="flex flex-wrap items-center gap-2">{c.skillPriority.order.map((s, i) => <li key={s} className="flex items-center gap-2">{i > 0 && <span className="text-gold" aria-hidden>›</span>}<span className="rounded-[3px] bg-card px-3 py-1.5 font-semibold">{s}</span></li>)}</ol><EvidenceNote evidence={c.skillPriority.evidence} /></>
          : <p className="text-text/85">이 캐릭터의 순서는 검증이 더 필요합니다. 그동안은 <Link href="/guides/skill-leveling/" className="link">역할별 기준</Link>을 따르세요.</p>}
        <h3 className="mb-2 mt-6 font-semibold">레벨업 순서</h3>
        <p>캐릭터 레벨 → 동기 레벨 → 스킬 → 장비 순서를 권합니다. 60레벨까지는 부담이 적고, 그 뒤로 비용이 크게 뜁니다. <Link href={`/tools/upgrade/?c=${c.id}`} className="link">필요한 재료 계산하기</Link></p>
      </Section>

      <Section title="추천 동기" id="motives">
        <div className="grid gap-6 md:grid-cols-2">{recs("전용 동기가 있다면", c.motives.best)}{recs("전용 동기가 없다면", c.motives.budget)}</div>
        <div className="mt-5 overflow-x-auto rounded border border-line" role="region" aria-label="전용 동기와 대체 동기 비교" tabIndex={0}>
          <table className="table w-full min-w-[34rem] text-sm">
            <caption className="px-4 py-3 text-left font-semibold text-gold">추천 동기 비교 · 수치 검증 상태 포함</caption>
            <thead><tr><th scope="col">구분</th><th scope="col">동기</th><th scope="col">획득 구분</th><th scope="col">검증 상태</th></tr></thead>
            <tbody>{[...c.motives.best.map((x) => ({ ...x, group: "우선 추천" })), ...c.motives.budget.map((x) => ({ ...x, group: "저투자 대안" }))].map((rec) => { const m = motiveById.get(rec.id); return m ? <tr key={rec.group + rec.id}><td>{rec.group}</td><td><Link className="link" href={`/motives/${m.id}/`}>{motiveName(m)}</Link></td><td>{m.category === "limited" ? "한정" : m.category === "standard" ? "상설" : m.category === "free" ? "무료" : "확인 중"}</td><td><StatusBadge status={m.evidence.status} /></td></tr> : null; })}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted">피해량 증가율과 뽑기 투자 효율은 동일한 조건의 검증된 비교 데이터가 없으면 산출하지 않습니다. 효과와 근거는 동기 상세 페이지에서 확인하세요.</p>
        <EvidenceNote evidence={c.motives.evidence} className="mt-4" />
      </Section>

      <Section title="추천 장비와 능력치" id="gear">
        <div className="grid gap-6 md:grid-cols-3">
          <div><h3 className="mb-2 font-sans text-sm font-semibold text-silver">장비 4세트</h3><ul className="space-y-3">{c.equipment.sets.map((s) => <li key={s.id}><Link href={`/equipment/#${s.id}`} className="link font-semibold">{setName(equipmentById.get(s.id)!)}</Link><span className="block text-text/85">{s.reason}</span></li>)}</ul></div>
          <div><h3 className="mb-2 font-sans text-sm font-semibold text-silver">능력치 우선순위</h3><ol className="list-decimal space-y-1 pl-5 marker:text-gold">{c.equipment.statPriority.map((s) => <li key={s}>{s}</li>)}</ol></div>
          <div><h3 className="mb-2 font-sans text-sm font-semibold text-silver">깨달음</h3>{c.equipment.epiphanies.length ? <ul className="space-y-1">{c.equipment.epiphanies.map((s) => <li key={s}>{s}</li>)}</ul> : <Missing>데이터 부족</Missing>}</div>
        </div>
        <EvidenceNote evidence={c.equipment.evidence} className="mt-4" />
      </Section>

      <Section title="추천 파티" id="teams">
        <h3 className="mb-3 font-sans text-sm font-semibold text-silver">잘 맞는 동료</h3>
        <ul className="mb-6 grid gap-3 xs:grid-cols-2 lg:grid-cols-4">{c.teammates.map((t) => <li key={t.id}><MiniCharacter id={t.id} sub={t.reason} /></li>)}</ul>
        <div className="space-y-4">{inTeams.slice(0, 4).map((t) => <article key={t.id} className="card p-5"><h3 className="mb-3 text-lg font-semibold"><Link href={`/teams/${t.id}/`} className="hover:text-gold">{t.nameKo}</Link></h3><TeamRow members={t.members} /><p className="mt-3 text-sm text-text/85">{t.synergy}</p></article>)}</div>
        {inTeams.length === 0 && <Missing>등록된 파티가 없습니다.</Missing>}
      </Section>

      <Section title="전투 사이클" id="rotation">
        <div className="grid gap-4 lg:grid-cols-2">{rots.map(({ level, r }) => r ? <RotationSteps key={level} rotation={r} /> : <div key={level} className="card p-5"><h3 className="text-lg font-semibold">{level === "beginner" ? "입문" : "숙련"} 사이클</h3><p className="mt-2 text-muted">실전 검증 자료가 부족합니다.</p><Link href={`/combat/rotations/?team=${c.id}`} className="link mt-2 inline-block py-2 text-sm">편집기에서 역할 기준 초안 만들기</Link></div>)}</div>
      </Section>

      <Section title="투자 수준별 추천" id="invest">
        <dl className="grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2">{(Object.keys(investLabel) as InvestmentTier[]).map((k) => <div key={k} className="bg-panel p-4"><dt className="mb-1 font-semibold text-gold">{investLabel[k]}</dt><dd>{c.investment[k]}</dd></div>)}</dl>
        <h3 className="mb-2 mt-6 font-semibold">잠재 능력 돌파 재료 (6단계 합계)</h3>
        {c.breakMaterials ? <><ul className="grid gap-x-6 sm:grid-cols-2">{c.breakMaterials.items.map((m) => <li key={m.name} className="flex justify-between border-b border-line py-2"><span>{m.name}</span><span className="font-semibold tabular-nums">{num(m.amount)}</span></li>)}</ul><EvidenceNote evidence={c.breakMaterials.evidence} /></> : <p>온스 354,000개는 모든 캐릭터가 같습니다. 나머지 재료는 <Missing /></p>}
      </Section>

      <Section title="상성과 한계" id="matchup">
        <p>{c.matchups ?? "특정 보스와의 상성은 실전 검증이 필요합니다."}</p>
        {badBosses.length > 0 && <p className="mt-3">{a.ko} 내성이 높은 보스: {badBosses.map((b, i) => <span key={b.id}>{i > 0 && ", "}<Link className="link" href={`/bosses/${b.id}/`}>{b.nameKo ?? b.nameEn}</Link></span>)}</p>}
      </Section>
      <Section title="출처와 확인 상태" id="sources"><p>등급·속성·역할·클래스의 근거입니다. 다른 항목의 근거는 각 구역에 적었습니다.</p><EvidenceNote evidence={c.evidence} /></Section>
    </>
  );
}
