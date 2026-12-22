import { PageHeader } from "@/components/page";
import { DamageCalculator } from "@/features/tools/damage";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("피해량 계산기", "능력치와 배율을 넣어 사이클 피해를 구하고 두 세팅을 비교합니다.", "/tools/damage/");
export default function Page() {
  return <><PageHeader title="피해량 계산기" crumbs={[{ href: "/tools/", label: "계산기" }]} lead="능력치와 배율을 넣어 사이클 피해를 구하고 두 세팅을 비교합니다." /><DamageCalculator /></>;
}
