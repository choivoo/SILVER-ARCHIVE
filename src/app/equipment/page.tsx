import { EvidenceNote } from "@/components/evidence";
import { Missing, Notice, PageHeader } from "@/components/page";
import { MiniCharacter } from "@/components/character-card";
import { characters } from "@/data/characters";
import { equipmentSets, setName } from "@/data/equipment";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("장비 세트", "장비 4세트 효과와 발동 조건, 추천 캐릭터.", "/equipment/");
export default function Page() {
  return (
    <>
      <PageHeader title="장비 세트" lead="머리·목·보조무기·장신구 네 부위를 모두 같은 세트로 맞춰야 효과가 나옵니다. 2세트 효과는 없습니다." />
      <Notice>1.0에는 16종이 있다고 알려졌습니다. 이름을 확인한 15종을 실었고, 효과를 모르는 세트는 그대로 비워 두었습니다.</Notice>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {equipmentSets.map((s) => {
          const users = characters.filter((c) => c.equipment.sets.some((x) => x.id === s.id));
          return (
            <li key={s.id} id={s.id} className="grid gap-x-8 gap-y-3 py-6 target:bg-card/60 md:grid-cols-[14rem_1fr]">
              <div><h2 className="text-xl font-semibold">{setName(s)}</h2>{s.nameKo && <p className="font-display text-muted">{s.nameEn}</p>}</div>
              <div>
                <p className="text-lg">{s.effect ?? <Missing>효과 확인 중</Missing>}</p>
                {s.condition && <p className="mt-1 text-text/85">조건: {s.condition}</p>}
                {s.suits && <p className="mt-1 text-sm text-muted">어울리는 대상: {s.suits}</p>}
                {users.length > 0 && <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{users.map((c) => <li key={c.id}><MiniCharacter id={c.id} /></li>)}</ul>}
                <EvidenceNote evidence={s.evidence} />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
