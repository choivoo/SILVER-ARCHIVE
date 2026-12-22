import { PageHeader } from "@/components/page";
import { GachaCalculator } from "@/features/tools/gacha";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("뽑기 확률 계산기", "누적 횟수와 뽑기 수로 목표 달성 확률과 확정까지 필요한 재화를 계산합니다.", "/tools/gacha/");
export default function Page() {
  return <><PageHeader title="뽑기 확률 계산기" crumbs={[{ href: "/tools/", label: "계산기" }]} lead="누적 횟수와 뽑기 수로 목표 달성 확률과 확정까지 필요한 재화를 계산합니다." /><GachaCalculator /></>;
}
