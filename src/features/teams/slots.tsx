"use client";
import { MiniCharacter } from "@/components/character-card";
import { SelectField } from "@/components/ui/fields";
import { characterById, characters } from "@/data/characters";
import { roleLabel } from "@/data/terms";

/** 4칸 편성 입력. 이미 고른 캐릭터는 다른 칸의 목록에서 빠지므로 중복될 수 없다. */
export function TeamSlots({ slots, onChange, ownedOnly }: { slots: (string | null)[]; onChange: (s: (string | null)[]) => void; ownedOnly?: string[] }) {
  const pool = characters.filter((c) => c.availability === "playable" && (!ownedOnly || ownedOnly.includes(c.id)));
  return (
    <div className="grid gap-3 xs:grid-cols-2 lg:grid-cols-4">
      {slots.map((id, i) => (
        <div key={i} className="card space-y-3 p-3">
          {id ? <MiniCharacter id={id} /> : <div className="flex h-[3.25rem] items-center text-muted">빈 자리</div>}
          <SelectField label={`${i + 1}번 자리`} value={id ?? ""} onChange={(v) => onChange(slots.map((s, k) => (k === i ? v || null : s)))}
            options={[{ value: "", label: "비우기" }, ...pool.concat(id && !pool.some((c) => c.id === id) ? [characterById.get(id)!] : []).filter((c) => c.id === id || !slots.includes(c.id)).map((c) => ({ value: c.id, label: `${c.nameKo} (${roleLabel[c.role]})` }))]} />
        </div>
      ))}
    </div>
  );
}
