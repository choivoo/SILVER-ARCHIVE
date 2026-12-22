import { PageHeader } from "@/components/page";
import { TeamBuilder } from "@/features/teams/builder";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("파티 빌더", "4인 파티를 만들고 역할, 공명, 버프 시너지를 분석합니다. 링크로 공유할 수 있습니다.", "/teams/builder/");
export default function Page() { return <><PageHeader title="파티 빌더" crumbs={[{ href: "/teams/", label: "파티" }]} lead="같은 캐릭터는 한 번만 넣을 수 있습니다." /><TeamBuilder /></>; }
