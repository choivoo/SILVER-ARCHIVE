import { PageHeader } from "@/components/page";
import { Checklist } from "@/features/checklist";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("숙제 체크리스트", "일일·주간 할 일을 체크하고 초기화까지 남은 시간을 확인합니다.", "/checklist/");
export default function Page() { return <><PageHeader title="숙제 체크리스트" lead="초기화 시각이 지나면 체크가 자동으로 풀립니다." /><Checklist /></>; }
