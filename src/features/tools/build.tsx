"use client";
import Link from "next/link";
import { useState } from "react";
import { Emblem } from "@/components/emblem";
import { Notice } from "@/components/page";
import { Field, NumberField, SelectField } from "@/components/ui/fields";
import { characterById, characters } from "@/data/characters";
import { equipmentById, equipmentSets, setName } from "@/data/equipment";
import { motiveById, motiveName, motives } from "@/data/motives";
import { ShareButton } from "@/features/user-buttons";
import { decodeBuild, encodeBuild, type Build } from "@/lib/build";
import { useQuery } from "@/lib/storage";

export function BuildShare() {
  const q = useQuery();
  const [draft, setDraft] = useState<Build | null>(null);
  const shared = q.has("c") ? decodeBuild(q) : null;
  const b = draft ?? shared ?? { c: "cinderella", l: 80, m: "", s: "", n: "" };
  const set = (p: Partial<Build>) => setDraft({ ...b, ...p });
  const c = characterById.get(b.c)!;
  const m = motiveById.get(b.m);
  const s = equipmentById.get(b.s);
  const clash = m?.identity && c.identity && m.identity !== c.identity;
  const recM = [...c.motives.best, ...c.motives.budget].find((x) => x.id === b.m);
  const recS = c.equipment.sets.find((x) => x.id === b.s);
  return (
    <>
      {q.has("c") && !shared && <div className="mb-5"><Notice tone="warn">공유 링크에 알 수 없는 값이 있어 기본 빌드를 보여 줍니다.</Notice></div>}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <SelectField label="캐릭터" value={b.c} onChange={(id) => set({ c: id, m: "", s: "" })} options={characters.map((x) => ({ value: x.id, label: x.nameKo }))} />
          <NumberField label="레벨" value={b.l} onChange={(l) => set({ l })} min={1} max={80} />
          <SelectField label="동기" value={b.m} onChange={(v) => set({ m: v })} options={[{ value: "", label: "선택 안 함" }, ...motives.map((x) => ({ value: x.id, label: motiveName(x) }))]} />
          <SelectField label="장비 4세트" value={b.s} onChange={(v) => set({ s: v })} options={[{ value: "", label: "선택 안 함" }, ...equipmentSets.map((x) => ({ value: x.id, label: setName(x) }))]} />
          <Field label="메모" hint="200자까지. 개인정보는 넣지 마세요. 링크에 그대로 담깁니다.">{(id, h) => <textarea id={id} aria-describedby={h} className="field min-h-24" maxLength={200} value={b.n} onChange={(e) => set({ n: e.target.value })} />}</Field>
        </div>
        <article className="card h-fit p-6">
          <div className="flex items-center gap-5"><Emblem character={c} className="w-24 shrink-0" /><div><h2 className="text-2xl font-semibold"><Link href={`/characters/${c.id}/`} className="hover:text-gold">{c.nameKo}</Link></h2><p className="text-muted">{b.l}레벨</p></div></div>
          <dl className="mt-5 space-y-3 border-t border-line pt-4">
            <div><dt className="text-sm text-muted">동기</dt><dd className="font-semibold">{m ? motiveName(m) : "선택 안 함"}</dd>{clash && <dd className="text-warn">클래스가 달라 고유 효과가 켜지지 않습니다.</dd>}{recM && <dd className="text-ok">추천 동기: {recM.reason}</dd>}</div>
            <div><dt className="text-sm text-muted">장비 4세트</dt><dd className="font-semibold">{s ? setName(s) : "선택 안 함"}</dd>{s?.effect && <dd className="text-text/85">{s.effect}</dd>}{recS && <dd className="text-ok">추천 세트: {recS.reason}</dd>}</div>
            {b.n && <div><dt className="text-sm text-muted">메모</dt><dd className="whitespace-pre-wrap">{b.n}</dd></div>}
          </dl>
          <div className="mt-5"><ShareButton path={`/tools/build/?${encodeBuild(b)}`} label="빌드 링크 복사" /></div>
        </article>
      </div>
    </>
  );
}
