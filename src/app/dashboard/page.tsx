import { PageHeader } from "@/components/page";
import { Dashboard } from "@/features/dashboard";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("내 계정", "보유 캐릭터와 동기, 재화, 목표, 북마크를 브라우저에 저장해 관리합니다.", "/dashboard/");
export default function Page() { return <><PageHeader title="내 계정" lead="로그인 없이 씁니다. 입력한 내용은 이 브라우저에만 저장됩니다." /><Dashboard /></>; }
