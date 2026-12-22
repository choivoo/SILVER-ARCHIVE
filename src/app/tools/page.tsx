import Link from "next/link";
import { PageHeader } from "@/components/page";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("계산기", "뽑기 확률, 재화 계획, 피해량, 육성 비용 계산기 모음.", "/tools/");
const tools = [
  ["/tools/gacha/", "뽑기 확률 계산기", "누적 횟수와 뽑기 수로 목표 달성 확률과 확정까지 필요한 재화를 계산합니다."],
  ["/tools/simulator/", "뽑기 시뮬레이터", "시드로 재현할 수 있는 모의 뽑기입니다."],
  ["/tools/planner/", "재화 계획", "가진 재화와 앞으로 받을 재화로 가능한 뽑기 수와 부족분을 계산합니다."],
  ["/tools/reroll/", "리세마라 시간 계산기", "한 번에 걸리는 시간과 성공률로 평균 소요 시간을 계산합니다."],
  ["/tools/damage/", "피해량 계산기", "능력치와 배율을 넣어 사이클 피해를 구하고 두 세팅을 비교합니다."],
  ["/tools/upgrade/", "육성 비용 계산기", "목표 레벨까지 필요한 경험치, 온스, 돌파 재료를 계산합니다."],
  ["/tools/build/", "빌드 공유", "캐릭터 빌드를 만들어 링크로 공유합니다."],
  ["/teams/recommend/", "보유 캐릭터로 파티 추천", "가진 캐릭터만으로 조건에 맞는 4인 파티를 찾습니다."],
  ["/combat/rotations/", "사이클 편집기", "전투 순서를 만들고 재생하며 문제를 점검합니다."],
] as const;
export default function Page() {
  return <><PageHeader title="계산기" lead="모두 브라우저에서 계산하며 입력한 값은 서버로 보내지 않습니다." /><ul className="divide-y divide-line border-y border-line">{tools.map(([href, t, d]) => <li key={href}><Link href={href} className="group grid gap-x-6 gap-y-0.5 py-4 sm:grid-cols-[16rem_1fr]"><span className="font-serif text-lg font-semibold group-hover:text-gold">{t}</span><span className="text-text/85">{d}</span></Link></li>)}</ul></>;
}
