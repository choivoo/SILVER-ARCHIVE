import { EvidenceNote } from "@/components/evidence";
import { PageHeader, Section } from "@/components/page";
import { updates, versionComparisons } from "@/data/updates";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("업데이트", "실버 팰리스 버전 소식과 사이트 변경 기록, 버전 비교.", "/updates/");
export default function Page() {
  return (
    <>
      <PageHeader title="업데이트" lead="게임 소식과 사이트 변경 기록을 날짜순으로 모았습니다." />
      <ol className="space-y-4">{updates.map((u) => <li key={u.id} id={u.id} className="card p-5"><p className="text-sm text-muted"><time dateTime={u.date}>{u.date}</time> · v{u.version} · <span className={u.kind === "game" ? "text-gold" : "text-silver"}>{u.kind === "game" ? "게임" : "사이트"}</span></p><h2 className="mt-1 text-xl font-semibold">{u.title}</h2><ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-gold">{u.items.map((i) => <li key={i}>{i}</li>)}</ul>{u.kind === "game" && <EvidenceNote evidence={u.evidence} />}</li>)}</ol>
      <Section title="버전 비교" id="compare"><p className="mb-5 text-muted">양쪽 버전 모두 근거가 있는 항목만 비교합니다. 캐릭터 상향·하향 기록은 확인된 것이 없습니다.</p>
        {versionComparisons.map((v) => <div key={v.from + v.to} className="mb-8"><h3 className="mb-2 text-lg font-semibold">{v.from} → {v.to}</h3><ul className="divide-y divide-line border-y border-line">{v.rows.map((r) => <li key={r.item} className="py-4"><p className="font-semibold">{r.item}</p><dl className="mt-1 grid gap-x-6 sm:grid-cols-2"><div><dt className="text-sm text-muted">이전</dt><dd>{r.before}</dd></div><div><dt className="text-sm text-gold">이후</dt><dd className="font-medium">{r.after}</dd></div></dl><EvidenceNote evidence={r.evidence} /></li>)}</ul></div>)}
      </Section>
    </>
  );
}
