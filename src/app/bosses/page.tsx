import Link from "next/link";
import { EvidenceNote } from "@/components/evidence";
import { Missing, PageHeader } from "@/components/page";
import { attributeLabel } from "@/data/terms";
import { enemies, resistanceRule } from "@/data/world";
import { AttributeIcon } from "@/components/emblem";
import { characters } from "@/data/characters";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("보스 공략", "보스별 내성 속성과 피해야 할 캐릭터, 공통 전투 원칙.", "/bosses/");
export default function Page() {
  return (
    <>
      <PageHeader title="보스 공략" lead="약점 속성은 없습니다. 보스마다 잘 안 통하는 속성이 하나씩 있으니, 그 속성의 딜러만 피하면 됩니다."><EvidenceNote evidence={resistanceRule.evidence} /></PageHeader>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="보스 내성표">
        <table className="table"><thead><tr><th scope="col">보스</th><th scope="col">40% 내성</th><th scope="col" className="hidden sm:table-cell">피할 딜러·제압</th></tr></thead>
          <tbody>{enemies.map((e) => { const avoid = characters.filter((c) => c.attribute === e.resistAttribute && (c.role === "dps" || c.role === "breaker")); return <tr key={e.id}><td><Link href={`/bosses/${e.id}/`} className="link inline-block py-1 font-semibold">{e.nameKo ?? e.nameEn}</Link>{e.nameKo && <span className="block text-sm text-muted">{e.nameEn}</span>}</td><td>{e.resistAttribute ? <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><AttributeIcon attribute={e.resistAttribute} />{attributeLabel[e.resistAttribute].ko}</span> : <Missing />}</td><td className="hidden sm:table-cell">{avoid.map((c) => c.nameKo).join(", ") || "없음"}</td></tr>; })}</tbody></table>
      </div>
    </>
  );
}
