import { PageHeader } from "@/components/page";
import { ResourcePlanner } from "@/features/tools/planner";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("재화 계획", "가진 재화와 앞으로 받을 재화로 가능한 뽑기 수와 부족분을 계산합니다.", "/tools/planner/");
export default function Page() {
  return <><PageHeader title="재화 계획" crumbs={[{ href: "/tools/", label: "계산기" }]} lead="가진 재화와 앞으로 받을 재화로 가능한 뽑기 수와 부족분을 계산합니다." /><ResourcePlanner /></>;
}
