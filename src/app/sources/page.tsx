import { StatusBadge } from "@/components/evidence";
import { Notice, PageHeader, Section } from "@/components/page";
import { sources } from "@/data/sources";
import { statusLabel } from "@/data/terms";
import { pageMeta } from "@/lib/site";
import type { Status } from "@/types/schema";
export const metadata = pageMeta("출처와 검증 기준", "실버 아카이브가 참고한 자료 목록과 확인 상태 기준.", "/sources/");
export default function Page() {
  const excerpt = sources.filter((s) => s.access === "excerpt").length;
  return (
    <>
      <PageHeader title="출처와 검증 기준" lead="정보마다 확인 상태, 확인 날짜, 게임 버전을 적습니다." />
      <Section title="확인 상태" id="status" className="mt-0"><dl className="divide-y divide-line border-y border-line">{(Object.keys(statusLabel) as Status[]).map((s) => <div key={s} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3"><dt><StatusBadge status={s} /></dt><dd>{statusLabel[s].help}</dd></div>)}</dl></Section>
      <div className="mt-6"><Notice tone="warn">자료 {sources.length}건 중 {excerpt}건은 검색 결과에 나온 발췌로만 확인했습니다. 공식 홈페이지 공지는 원문을 직접 읽었습니다. ‘발췌 확인’ 자료는 중요한 결정 전에 원문을 여세요.</Notice></div>
      <Section title="저작권 안내" id="rights"><p>실버 아카이브는 비공식 팬 사이트이며 Elementa와 관계가 없습니다. 게임 이름과 관련 상표의 권리는 각 권리자에게 있습니다. Elementa의 2차 창작 가이드에 따라 비영리로 운영합니다. 게임 원화는 쓰지 않았고, 문장과 배경은 직접 그린 그림입니다.</p></Section>
      <Section title={`참고 자료 ${sources.length}건`} id="list"><ul className="divide-y divide-line border-y border-line">{sources.map((s) => <li key={s.id} className="py-3"><a href={s.url} target="_blank" rel="noreferrer noopener" className="link">{s.title}</a><p className="text-sm text-muted">{s.publisher} · {s.checkedAt} 확인 · v{s.gameVersion} · {s.access === "excerpt" ? "발췌 확인" : "원문 확인"}</p></li>)}</ul></Section>
    </>
  );
}
