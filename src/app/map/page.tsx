import { PageHeader } from "@/components/page";
import { WorldMap } from "@/features/map/world-map";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("탐험 지도", "실버니아 13개 구역의 금고 번호와 퍼즐을 체크하고 진행률을 저장합니다.", "/map/");
export default function Page() { return <><PageHeader title="탐험 지도" lead="구역을 누르면 금고 번호와 퍼즐 목록이 나옵니다. 체크하면 자동으로 저장됩니다." /><WorldMap /></>; }
