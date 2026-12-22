import { PageHeader } from "@/components/page";
import { RerollCalculator } from "@/features/tools/reroll";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("리세마라 시간 계산기", "한 번에 걸리는 시간과 성공률로 평균 소요 시간을 계산합니다.", "/tools/reroll/");
export default function Page() {
  return <><PageHeader title="리세마라 시간 계산기" crumbs={[{ href: "/tools/", label: "계산기" }]} lead="한 번에 걸리는 시간과 성공률로 평균 소요 시간을 계산합니다." /><RerollCalculator /></>;
}
