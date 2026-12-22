import { Notice, PageHeader, Section } from "@/components/page";
import { tierMeta } from "@/data/tiers";
import { TierBrowser } from "@/features/tier-browser";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("티어표", "실버 팰리스 1.0 캐릭터 티어표. 딜러, 서포터, 제압, 보스전, 초보자, 무과금 환경별 평가와 근거.", "/tier-list/");
export default function Page() {
  return (
    <>
      <PageHeader title="캐릭터 티어표" lead={`v${tierMeta.version} 기준, ${tierMeta.evaluatedAt} 평가. 순위마다 이유를 적었습니다.`} />
      <TierBrowser />
      <Section title="평가 기준" id="criteria"><dl className="grid gap-x-8 sm:grid-cols-2">{tierMeta.criteria.map(([k, v]) => <div key={k} className="border-b border-line py-3"><dt className="font-semibold text-gold">{k}</dt><dd>{v}</dd></div>)}</dl></Section>
      <Section title="전제와 한계" id="assumptions"><ul className="mb-4 list-disc space-y-1 pl-5 marker:text-gold">{tierMeta.assumptions.map((a) => <li key={a}>{a}</li>)}</ul><Notice>{tierMeta.sourceQuality}</Notice></Section>
      <Section title="변경 기록" id="history"><ul>{tierMeta.history.map((h) => <li key={h.date}><time dateTime={h.date} className="mr-3 text-gold">{h.date}</time>{h.change}</li>)}</ul></Section>
    </>
  );
}
