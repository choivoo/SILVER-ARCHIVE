import { PageHeader } from "@/components/page";
import { BuildShare } from "@/features/tools/build";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("빌드 공유", "캐릭터 빌드를 만들어 링크로 공유합니다.", "/tools/build/");
export default function Page() {
  return <><PageHeader title="빌드 공유" crumbs={[{ href: "/tools/", label: "계산기" }]} lead="캐릭터 빌드를 만들어 링크로 공유합니다." /><BuildShare /></>;
}
