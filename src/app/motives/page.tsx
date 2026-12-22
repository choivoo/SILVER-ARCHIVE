import Link from "next/link";
import { Notice, PageHeader } from "@/components/page";
import { MotiveBrowser } from "@/features/motives/browser";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("동기(모티브) 도감", "실버 팰리스의 무기인 동기의 등급, 클래스, 효과와 추천 캐릭터.", "/motives/");
export default function Page() {
  return (
    <>
      <PageHeader title="동기(모티브) 도감" lead="동기는 무기에 해당하는 카드입니다. 캐릭터와 클래스가 맞아야 고유 효과가 켜집니다."><p className="mt-3 flex flex-wrap gap-x-5"><Link className="link" href="/motives/compare/">동기 비교하기</Link><Link className="link" href="/equipment/">장비 세트 보기</Link></p></PageHeader>
      <div className="mb-6"><Notice>공식 뽑기 목록의 동기를 모두 실었습니다. 한정 5성 1종, 상설 5성 5종, 4성 24종, 3성 18종입니다. 나머지는 다른 자료에서만 확인한 이름이라 따로 표시했습니다.</Notice></div>
      <MotiveBrowser />
    </>
  );
}
