import Link from "next/link";
import { PageHeader, Section } from "@/components/page";
import { teased } from "@/data/characters";
import { CharacterBrowser } from "@/features/characters/browser";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("캐릭터 도감", "실버 팰리스 1.0 플레이어블 캐릭터 20명의 속성, 역할, 티어와 추천 빌드.", "/characters/");
export default function Page() {
  return (
    <>
      <PageHeader title="캐릭터 도감" lead="1.0 버전 캐릭터 20명입니다. 탐정의 두 모습(후긴·무닌)은 하나로 묶었습니다."><p className="mt-3"><Link className="link" href="/characters/compare/">두 명 이상 나란히 비교하기</Link></p></PageHeader>
      <CharacterBrowser />
      <Section title="등장이 예고된 캐릭터" id="teased"><ul className="space-y-2">{teased.map((t) => <li key={t.nameEn} className="card p-4"><strong className="font-serif text-lg">{t.nameKo}</strong> <span className="font-display text-muted">{t.nameEn}</span><p className="text-sm text-muted">{t.note}</p></li>)}</ul></Section>
    </>
  );
}
