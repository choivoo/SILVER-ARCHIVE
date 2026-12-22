import { PageHeader } from "@/components/page";
import { GachaSimulator } from "@/features/tools/simulator";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("뽑기 시뮬레이터", "시드로 재현할 수 있는 모의 뽑기입니다.", "/tools/simulator/");
export default function Page() {
  return <><PageHeader title="뽑기 시뮬레이터" crumbs={[{ href: "/tools/", label: "계산기" }]} lead="시드로 재현할 수 있는 모의 뽑기입니다." /><GachaSimulator /></>;
}
