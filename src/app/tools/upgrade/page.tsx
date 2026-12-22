import { PageHeader } from "@/components/page";
import { UpgradeCalculator } from "@/features/tools/upgrade";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("육성 비용 계산기", "목표 레벨까지 필요한 경험치, 온스, 돌파 재료를 계산합니다.", "/tools/upgrade/");
export default function Page() {
  return <><PageHeader title="육성 비용 계산기" crumbs={[{ href: "/tools/", label: "계산기" }]} lead="목표 레벨까지 필요한 경험치, 온스, 돌파 재료를 계산합니다." /><UpgradeCalculator /></>;
}
