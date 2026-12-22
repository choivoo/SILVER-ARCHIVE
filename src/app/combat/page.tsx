import Link from "next/link";
import { AttributeIcon } from "@/components/emblem";
import { PageHeader, Section } from "@/components/page";
import { buttonVariants } from "@/components/ui/button";
import { attributeLabel, glossary } from "@/data/terms";
import { DrillCard } from "@/features/combat/drill";
import { pageMeta } from "@/lib/site";
import type { Attribute } from "@/types/schema";
export const metadata = pageMeta("전투 시스템", "패링, 그로기, 처형, 속성 공명과 용어 사전.", "/combat/");
const signals = [
  ["노란빛", "패링", "맞기 직전에 스태미나를 써서 받아칩니다. 성공하면 패링 반격으로 이어집니다.", "#F0C95A"],
  ["빨간빛", "회피", "패링할 수 없습니다. 회피만 통하고, 성공하면 회피 반격을 할 수 있습니다.", "#F08A6B"],
  ["파란빛", "저지", "더 강한 공격으로 적의 공격을 끊습니다.", "#8CC8EE"],
] as const;
const flow = [
  ["패링", "노란빛이 보이면 맞기 직전에 받아칩니다. 피해를 막고 그로기를 크게 쌓습니다."],
  ["그로기", "제압 캐릭터가 게이지를 채웁니다. 가득 차면 적이 잠시 무방비가 됩니다."],
  ["버프", "그로기가 열리기 직전에 서포터와 생존 캐릭터의 버프를 겁니다."],
  ["처형", "딜러로 바꿔 처형부터 넣고, 그로기가 끝날 때까지 주력기를 씁니다."],
];
export default function Page() {
  return (
    <>
      <PageHeader title="전투 시스템" lead="패링으로 시작해 처형으로 끝나는 한 바퀴를 익히면 대부분의 보스가 쉬워집니다."><div className="mt-5 flex flex-wrap gap-3"><Link href="/guides/combat-basics/" className={buttonVariants({ variant: "primary" })}>단계별 훈련 보기</Link><Link href="/combat/rotations/" className={buttonVariants()}>사이클 편집기</Link><Link href="/bosses/" className={buttonVariants()}>보스 공략</Link></div></PageHeader>
      <Section title="전투의 한 바퀴" id="flow" className="mt-0"><ol className="grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">{flow.map(([t, d], i) => <li key={t} className="bg-panel p-5"><span className="font-display text-3xl text-gold">{i + 1}</span><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-text/85">{d}</p></li>)}</ol></Section>
      <Section title="공격 신호 읽기" id="signals"><p className="mb-4 max-w-3xl text-muted">적이 공격을 준비할 때 보이는 빛의 색에 따라 대응이 다릅니다. 공식 「탐정 실전 매뉴얼 2」의 설명입니다.</p><dl className="grid gap-4 sm:grid-cols-3">{signals.map(([light, act, d, c]) => <div key={light} className="card p-5"><dt className="flex items-center gap-2 text-lg font-semibold"><span aria-hidden className="size-3 rounded-full" style={{ background: c }} />{light} → {act}</dt><dd className="mt-1 text-text/85">{d}</dd></div>)}</dl></Section>
      <Section title="조작 감각 연습" id="drill"><DrillCard /></Section>
      <Section title="속성 공명" id="resonance"><p className="mb-4 max-w-3xl text-muted">공격할 때마다 적에게 속성 게이지가 쌓이고, 가득 차면 속성마다 다른 추가 효과가 터집니다. 같은 속성 캐릭터를 함께 쓰면 더 빨리 찹니다.</p><dl className="grid gap-x-8 sm:grid-cols-2">{(Object.keys(attributeLabel) as Attribute[]).map((k) => { const a = attributeLabel[k]; return <div key={k} className="border-b border-line py-3"><dt className="flex flex-wrap items-center gap-x-2 font-semibold"><AttributeIcon attribute={k} size={22} />{a.ko} <span className="font-display text-muted">{a.en}</span> · {a.resonance}</dt><dd className="text-text/85">{a.effect}</dd></div>; })}</dl></Section>
      <Section title="용어 사전" id="glossary"><dl className="grid gap-x-8 sm:grid-cols-2">{glossary.map((g) => <div key={g.en} className="border-b border-line py-3"><dt className="font-semibold text-gold">{g.ko} <span className="font-display font-normal text-muted">{g.en}</span></dt><dd>{g.desc}</dd></div>)}</dl></Section>
    </>
  );
}
