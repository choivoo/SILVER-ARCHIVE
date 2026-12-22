import { PageHeader } from "@/components/page";
import { TeamRecommend } from "@/features/teams/recommend";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("보유 캐릭터로 파티 추천", "가진 캐릭터를 고르면 조건에 맞는 4인 파티를 이유와 함께 추천합니다.", "/teams/recommend/");
export default function Page() { return <><PageHeader title="보유 캐릭터로 파티 추천" crumbs={[{ href: "/teams/", label: "파티" }]} lead="가진 캐릭터만으로 만들 수 있는 편성을 모두 비교합니다." /><TeamRecommend /></>; }
