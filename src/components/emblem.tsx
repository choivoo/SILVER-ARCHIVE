import { attributeLabel } from "@/data/terms";
import type { Attribute, Character } from "@/types/schema";
import { cn } from "@/lib/utils";

/** 속성 문양: 게임 아이콘을 쓰지 않고 직접 그린 도형 */
const glyph: Record<Attribute, React.ReactNode> = {
  ignis: <path d="M12 2c1 4 6 6.500 6 12a6 6 0 0 1-12 0c0-3 1.500-4.500 2.500-6 .5 1.500 1 2 2 2.500C10.500 7.500 11 5 12 2Z" />,
  glacies: <path d="M12 2v20M3.300 7l17.400 10M3.300 17 20.700 7M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" />,
  fulmen: <path d="M14 2 5 13.500h6L9.500 22 19 10h-6L14 2Z" />,
  gravitas: <><circle cx="12" cy="12" r="4" /><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" transform="rotate(-25 12 12)" /></>,
  radiatio: <><circle cx="12" cy="12" r="2.200" /><path d="M12 12 7.500 4.200a9 9 0 0 1 9 0L12 12Zm0 0h9a9 9 0 0 1-4.500 7.800L12 12Zm0 0-4.500 7.800A9 9 0 0 1 3 12h9Z" opacity=".75" /></>,
  alba: <path d="M12 1.500 14.300 9.700 22.500 12l-8.200 2.300L12 22.500l-2.300-8.200L1.500 12l8.200-2.300L12 1.500Z" />,
  ferrugo: <><path d="M12 3a9 9 0 1 0 9 9" fill="none" /><circle cx="12" cy="12" r="3.500" /><circle cx="18" cy="6" r="1.800" /></>,
};

export function AttributeIcon({ attribute, size = 18, className }: { attribute: Attribute; size?: number; className?: string }) {
  const a = attributeLabel[attribute];
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={`${a.ko} 속성`} className={cn("shrink-0", className)} fill={a.color} stroke={a.color} strokeWidth="1.500" strokeLinejoin="round" strokeLinecap="round">
      {glyph[attribute]}
    </svg>
  );
}

/** 공식 일러스트 대신 쓰는 카메오풍 문장. 이름 첫 글자와 속성 문양으로 구성한다. */
export function Emblem({ character: c, className }: { character: Pick<Character, "id" | "nameKo" | "attribute" | "rarity">; className?: string }) {
  const color = attributeLabel[c.attribute].color;
  const id = `em-${c.id}`;
  const ticks = c.rarity === 5 ? 40 : 28;
  return (
    <svg viewBox="0 0 100 100" className={cn("block", className)} role="img" aria-label={`${c.nameKo} 문장`}>
      <defs>
        <radialGradient id={id} cx="50%" cy="38%" r="65%">
          <stop offset="0" stopColor={color} stopOpacity=".42" />
          <stop offset="1" stopColor="#0d111b" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${id})`} stroke={c.rarity === 5 ? "#d6b878" : "#aab8cf"} strokeWidth="1.500" />
      {Array.from({ length: ticks }, (_, i) => (
        <line key={i} x1="50" y1="7.500" x2="50" y2={i % 4 ? 10 : 12.500} stroke={c.rarity === 5 ? "#d6b878" : "#aab8cf"} strokeWidth=".8" transform={`rotate(${(360 / ticks) * i} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="35" fill="none" stroke={color} strokeOpacity=".55" strokeWidth=".7" />
      <g transform="translate(26 24) scale(2)" fill={color} stroke={color} strokeWidth="1" strokeLinejoin="round" opacity=".2">{glyph[c.attribute]}</g>
      <text x="50" y="61" textAnchor="middle" fontSize="33" fontWeight="600" fill="#f4f1e9" style={{ fontFamily: "var(--font-serif)" }}>{c.nameKo[0]}</text>
    </svg>
  );
}
