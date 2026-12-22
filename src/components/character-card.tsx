import Link from "next/link";
import { characterById } from "@/data/characters";
import { tierLists } from "@/data/tiers";
import { attributeLabel, playstyleLabel, roleLabel } from "@/data/terms";
import type { Character } from "@/types/schema";
import { cn } from "@/lib/utils";
import { AttributeIcon, Emblem } from "./emblem";

const general = new Map(tierLists[0]!.entries.map((e) => [e.characterId, e.tier]));
export const tierOf = (id: string) => general.get(id) ?? "hold";
export const tierColor = { S: "bg-gold text-ink", A: "bg-silver text-ink", B: "bg-line text-text", hold: "border border-line text-muted" } as const;
export const TierMark = ({ tier }: { tier: keyof typeof tierColor }) => <span className={cn("inline-grid h-6 min-w-6 justify-self-start self-start place-items-center rounded-[3px] px-1.5 text-xs font-bold", tierColor[tier])}>{tier === "hold" ? "보류" : tier}</span>;

export function CharacterCard({ character: c }: { character: Character }) {
  return (
    <Link href={`/characters/${c.id}/`} className="card lift group flex h-full flex-col p-4 text-center">
      <div className="mb-1 flex items-center justify-between">
        <AttributeIcon attribute={c.attribute} />
        <TierMark tier={tierOf(c.id)} />
      </div>
      <Emblem character={c} className="mx-auto w-3/5 max-w-32" />
      <div className="mt-2 font-serif text-lg font-semibold group-hover:text-gold">{c.nameKo}</div>
      <div className="font-display text-[.95rem] leading-tight text-muted">{c.nameEn}</div>
      <div className={cn("mt-1 text-xs tracking-widest", c.rarity === 5 ? "text-gold" : "text-silver")} aria-label={`${c.rarity}성`}>{"★".repeat(c.rarity)}</div>
      <div className="mt-2 text-sm text-text/85">{attributeLabel[c.attribute].ko} · {playstyleLabel[c.playstyle]} {roleLabel[c.role]}</div>
      {c.availability === "upcoming" && <div className="mt-1 text-xs font-semibold text-warn">{c.availableFrom.slice(5).replace("-", "월 ").replace(/^0/, "").replace(" 0", " ")}일 등장 예정</div>}
    </Link>
  );
}

export function MiniCharacter({ id, sub, link = true }: { id: string; sub?: string; link?: boolean }) {
  const c = characterById.get(id);
  if (!c) return null;
  const body = (
    <>
      <Emblem character={c} className="size-12 shrink-0" />
      <span className="min-w-0 text-left"><span className="block font-semibold group-hover:text-gold">{c.nameKo}</span><span className="block text-xs text-muted">{sub ?? roleLabel[c.role]}</span></span>
    </>
  );
  return link ? <Link href={`/characters/${c.id}/`} className="group flex min-h-12 items-center gap-2.5">{body}</Link> : <span className="flex items-center gap-2.5">{body}</span>;
}
export const TeamRow = ({ members, link = true }: { members: string[]; link?: boolean }) => (
  <ul className="grid grid-cols-1 gap-3 xs:grid-cols-2 lg:grid-cols-4">{members.map((id) => <li key={id}><MiniCharacter id={id} link={link} /></li>)}</ul>
);
