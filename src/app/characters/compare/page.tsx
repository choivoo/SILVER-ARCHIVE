import { PageHeader } from "@/components/page";
import { CharacterCompare } from "@/features/characters/compare";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("캐릭터 비교", "캐릭터의 역할, 강점, 투자 비용, 동기 의존도를 나란히 비교합니다.", "/characters/compare/");
export default function Page() {
  return <><PageHeader title="캐릭터 비교" crumbs={[{ href: "/characters/", label: "캐릭터" }]} lead="최대 네 명까지 나란히 놓고 봅니다. 검증되지 않은 피해량 순위는 싣지 않습니다." /><CharacterCompare /></>;
}
