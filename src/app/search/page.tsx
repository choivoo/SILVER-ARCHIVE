import { PageHeader } from "@/components/page";
import { SearchPage } from "@/features/search-page";
import { pageMeta } from "@/lib/site";
export const metadata = { ...pageMeta("검색", "캐릭터, 동기, 파티, 보스, 공략, 용어를 한 번에 찾습니다.", "/search/"), robots: { index: false } };
export default function Page() { return <><PageHeader title="검색" /><SearchPage /></>; }
