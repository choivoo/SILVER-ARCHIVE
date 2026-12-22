import { PageHeader } from "@/components/page";
import { GuideBrowser } from "@/features/guide-browser";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("공략", "초보자 가이드, 육성, 장비 파밍, 리세마라, 전투 훈련, 탐험 공략.", "/guides/");
export default function Page() { return <><PageHeader title="공략" lead="처음이라면 종합 가이드부터 순서대로 읽으세요." /><GuideBrowser /></>; }
