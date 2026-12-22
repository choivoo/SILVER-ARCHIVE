import Link from "next/link";
import { PageHeader } from "@/components/page";
import { buttonVariants } from "@/components/ui/button";
import { TeamBrowser } from "@/features/teams/browser";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("추천 파티", "캐릭터별 추천 파티와 시너지, 대체 캐릭터, 무과금 편성.", "/teams/");
export default function Page() {
  return <><PageHeader title="추천 파티" lead="게임 내 추천과 커뮤니티 추천을 구분했습니다. 피해량 순위가 아니라 구성의 이유를 보여 줍니다."><div className="mt-5 flex flex-wrap gap-3"><Link href="/teams/recommend/" className={buttonVariants({ variant: "primary" })}>내 캐릭터로 추천받기</Link><Link href="/teams/builder/" className={buttonVariants()}>파티 직접 만들기</Link></div></PageHeader><TeamBrowser /></>;
}
