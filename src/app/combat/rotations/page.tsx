import { PageHeader } from "@/components/page";
import { RotationEditor } from "@/features/combat/rotation-editor";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("사이클 편집기", "전투 사이클을 만들고 재생하며 버프 끊김과 자원 부족을 점검합니다.", "/combat/rotations/");
export default function Page() { return <><PageHeader title="사이클 편집기" crumbs={[{ href: "/combat/", label: "전투" }]} lead="파티를 고르면 초안을 만들고, 순서대로 재생하며 연습할 수 있습니다. 동작 시간의 실측 자료가 없어 비워 둔 칸은 2초로 계산합니다." /><RotationEditor /></>; }
