import { PageHeader } from "@/components/page";
import { MotiveCompare } from "@/features/motives/compare";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("동기 비교", "같은 캐릭터가 쓸 수 있는 동기의 클래스, 효과, 획득 방법을 비교합니다.", "/motives/compare/");
export default function Page() {
  return <><PageHeader title="동기 비교" crumbs={[{ href: "/motives/", label: "동기" }]} lead="캐릭터를 고르면 추천 동기를 나란히 보여 줍니다. 피해량 차이는 직접 계산기로 확인하세요." /><MotiveCompare /></>;
}
