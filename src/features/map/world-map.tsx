"use client";
import { Maximize2, Minus, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EvidenceNote } from "@/components/evidence";
import { Notice, Section } from "@/components/page";
import { Button } from "@/components/ui/button";
import { Chips, SelectField } from "@/components/ui/fields";
import { districts, missingCategories, poiCategoryLabel, pois, streetLabel } from "@/data/world";
import { useMounted, useUserData } from "@/lib/storage";
import { clampNumber, cn } from "@/lib/utils";
import type { Poi } from "@/types/schema";

const W = 915, H = 770;
const streetColor = { morgue: "#8fa3c8", "four-crowns": "#d6b878", dayfair: "#69c6a3", underground: "#a8adba" } as const;
type View = { x: number; y: number; k: number };
const home: View = { x: 0, y: 0, k: 1 };
const fit = (v: View): View => ({ k: v.k, x: clampNumber(v.x, W - W * v.k, 0, 0), y: clampNumber(v.y, H - H * v.k, 0, 0) });
const zoomAt = (v: View, factor: number, cx: number, cy: number): View => {
  const k = Math.min(4, Math.max(1, v.k * factor));
  return fit({ k, x: cx - ((cx - v.x) * k) / v.k, y: cy - ((cy - v.y) * k) / v.k });
};
type Category = Poi["category"];
const available = (["safe", "puzzle"] as const);

export function WorldMap() {
  const { data, toggle, update } = useUserData();
  const mounted = useMounted();
  const got = mounted ? data.collected : [];
  const pins = mounted ? data.pins : [];
  const [view, setView] = useState(home);
  const [sel, setSel] = useState("riverside");
  const [cats, setCats] = useState<Category[]>([...available]);
  const [hideDone, setHideDone] = useState(false);
  const [pinMode, setPinMode] = useState(false);
  const [pinText, setPinText] = useState("");
  const wrap = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const moved = useRef(0);

  const toMap = (clientX: number, clientY: number) => {
    const m = svg.current?.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    return { x: (clientX - m.e) / m.a, y: (clientY - m.f) / m.d };
  };
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    // Ctrl+휠(트랙패드 핀치)만 확대에 쓴다. 일반 휠은 페이지 스크롤로 남긴다.
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !document.fullscreenElement) return;
      e.preventDefault();
      const p = toMap(e.clientX, e.clientY);
      setView((v) => zoomAt(v, Math.exp(-e.deltaY * 0.004), p.x, p.y));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const others = [...pointers.current].filter(([id]) => id !== e.pointerId).map(([, p]) => p);
    const a = toMap(prev.x, prev.y), b = toMap(e.clientX, e.clientY);
    const dist = Math.abs(e.clientX - prev.x) + Math.abs(e.clientY - prev.y);
    moved.current += dist;
    if (moved.current > 6 && !svg.current!.hasPointerCapture(e.pointerId)) svg.current!.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const o = others[0];
    if (o) {
      const c = toMap(o.x, o.y);
      const before = Math.hypot(a.x - c.x, a.y - c.y), after = Math.hypot(b.x - c.x, b.y - c.y);
      if (before > 1) setView((v) => zoomAt(v, after / before, c.x, c.y));
    } else setView((v) => fit({ ...v, x: v.x + b.x - a.x, y: v.y + b.y - a.y }));
  };
  const release = (e: React.PointerEvent) => { pointers.current.delete(e.pointerId); };
  const click = (e: React.MouseEvent) => {
    if (!pinMode || moved.current > 6) return;
    const p = toMap(e.clientX, e.clientY);
    const x = Math.round((p.x - view.x) / view.k), y = Math.round((p.y - view.y) / view.k);
    update((d) => ({ pins: [...d.pins, { id: crypto.randomUUID(), x, y, label: pinText.trim().slice(0, 60) || `메모 ${d.pins.length + 1}` }].slice(-300) }));
    setPinText("");
    setPinMode(false);
  };
  const progress = (id: string) => { const all = pois.filter((p) => p.districtId === id); return { n: all.filter((p) => got.includes(p.id)).length, all: all.length }; };
  const d = districts.find((x) => x.id === sel)!;
  const list = pois.filter((p) => p.districtId === sel && cats.includes(p.category) && !(hideDone && got.includes(p.id)));
  const done = pois.filter((p) => got.includes(p.id)).length;
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Chips label="종류" selected={cats} onToggle={(v) => setCats(cats.includes(v) ? cats.filter((c) => c !== v) : [...cats, v])} options={available.map((v) => ({ value: v as Category, label: `${poiCategoryLabel[v]} ${pois.filter((p) => p.category === v).length}` }))} />
        <label className="inline-flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-gold" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />완료한 항목 숨기기</label>
        <p className="text-muted">등록 항목 <strong className="text-text">{done}/{pois.length}</strong> 완료</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div ref={wrap} className="self-start overflow-hidden rounded border border-line bg-panel [&:fullscreen]:flex [&:fullscreen]:flex-col">
          <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="실버니아 구역 개념도" className={cn("block min-h-0 w-full flex-1 select-none", view.k > 1 ? "touch-none" : "touch-pan-y", pinMode ? "cursor-crosshair" : "cursor-grab")}
            onPointerDown={(e) => { if (pointers.current.size === 0) moved.current = 0; pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pointers.current.size > 1) for (const id of pointers.current.keys()) try { svg.current!.setPointerCapture(id); } catch { /* 이미 끝난 포인터 */ } }}
            onPointerMove={onMove} onPointerUp={release} onPointerCancel={release} onPointerLeave={release} onClick={click}>
            <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
              {([["morgue", 135, 40], ["four-crowns", 457, 40], ["dayfair", 780, 40], ["underground", 457, 630]] as const).map(([s, x, y]) => <text key={s} x={x} y={y} textAnchor="middle" fontSize="20" fill={streetColor[s]} fontWeight="600">{streetLabel[s]}</text>)}
              {districts.map((r) => {
                const s = r.schematic, p = progress(r.id), on = r.id === sel, c = streetColor[r.street];
                const pick = () => { if (moved.current <= 6 && !pinMode) setSel(r.id); };
                return (
                  <g key={r.id} role="button" tabIndex={0} aria-pressed={on} aria-label={`${r.nameKo}, 완료 ${p.n}/${p.all}`} className="cursor-pointer outline-offset-2" onClick={pick} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(r.id); } }}>
                    <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="4" fill={on ? "#2c3752" : "#20283a"} stroke={c} strokeWidth={on ? 3 : 1.2} />
                    <text x={s.x + 14} y={s.y + 32} fontSize="21" fontWeight="600" fill="#f4f1e9">{r.nameKo}</text>
                    <text x={s.x + 14} y={s.y + 53} fontSize="15" fill="#a8adba">{r.nameEn}</text>
                    {p.all > 0 ? <><rect x={s.x + 14} y={s.y + s.h - 20} width={s.w - 28} height="5" rx="2.5" fill="#0d111b" /><rect x={s.x + 14} y={s.y + s.h - 20} width={((s.w - 28) * p.n) / p.all} height="5" rx="2.5" fill={c} /><text x={s.x + s.w - 14} y={s.y + s.h - 28} textAnchor="end" fontSize="16" fill="#f4f1e9">{p.n}/{p.all}</text></> : <text x={s.x + s.w - 14} y={s.y + s.h - 16} textAnchor="end" fontSize="14" fill="#a8adba">정보 확인 중</text>}
                  </g>
                );
              })}
              {pins.map((p) => <g key={p.id} transform={`translate(${p.x} ${p.y}) scale(${1 / Math.sqrt(view.k)})`} pointerEvents="none"><path d="M0 0c-9-12-12-16-12-22a12 12 0 1 1 24 0c0 6-3 10-12 22Z" fill="#e57c83" stroke="#0d111b" strokeWidth="1.5" /><text y="-40" textAnchor="middle" fontSize="16" fill="#fff" stroke="#0d111b" strokeWidth="4" paintOrder="stroke">{p.label}</text></g>)}
            </g>
          </svg>
          <div className="flex justify-end border-t border-line bg-ink">
            <Button size="icon" variant="ghost" aria-label="확대" onClick={() => setView((v) => zoomAt(v, 1.4, W / 2, H / 2))}><Plus size={18} /></Button>
            <Button size="icon" variant="ghost" aria-label="축소" onClick={() => setView((v) => zoomAt(v, 1 / 1.4, W / 2, H / 2))}><Minus size={18} /></Button>
            <Button size="icon" variant="ghost" aria-label="처음 크기로" onClick={() => setView(home)}><RotateCcw size={17} /></Button>
            <Button size="icon" variant="ghost" aria-label="전체 화면" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void wrap.current?.requestFullscreen?.().catch(() => {}); }}><Maximize2 size={17} /></Button>
          </div>
        </div>
        <div>
          <SelectField label="구역" value={sel} onChange={setSel} options={districts.map((x) => ({ value: x.id, label: `${x.nameKo} (${progress(x.id).n}/${progress(x.id).all})` }))} />
          <h2 className="mt-5 text-2xl font-semibold">{d.nameKo}</h2><p className="text-muted">{streetLabel[d.street]} · {d.nameEn}</p>{d.note && <p className="mt-2">{d.note}</p>}
          <ul className="mt-4 divide-y divide-line border-y border-line" aria-live="polite">{list.map((p) => { const on = got.includes(p.id); return (
            <li key={p.id} className="py-3"><label className="flex min-h-11 cursor-pointer items-start gap-3"><input type="checkbox" className="mt-1 size-5 shrink-0 accent-gold" checked={on} onChange={() => toggle("collected", p.id)} /><span><span className={cn("font-semibold", on && "text-muted line-through")}>{p.title}</span><span className="block text-sm text-text/85">{p.howTo}</span></span></label><EvidenceNote evidence={p.evidence} className="ml-8" /></li>
          ); })}</ul>
          {!list.length && <p className="py-4 text-muted">{progress(sel).all ? "조건에 맞는 항목이 없습니다. 위의 종류를 켜 보세요." : "이 구역은 검증된 자료가 부족합니다."}</p>}
          <EvidenceNote evidence={d.evidence} />
        </div>
      </div>
      <Section title="내 메모 핀" id="pins">
        <div className="flex flex-wrap items-end gap-3"><div className="w-full max-w-xs"><label htmlFor="pin" className="mb-1.5 block text-sm font-semibold text-silver">메모 내용</label><input id="pin" className="field" maxLength={60} placeholder="예: 상자 위치 다시 확인" value={pinText} onChange={(e) => setPinText(e.target.value)} /></div><Button variant={pinMode ? "primary" : "outline"} aria-pressed={pinMode} onClick={() => setPinMode(!pinMode)}>{pinMode ? "지도에서 위치를 누르세요" : "지도에 핀 찍기"}</Button></div>
        {pins.length > 0 && <ul className="mt-4 divide-y divide-line border-y border-line">{pins.map((p) => <li key={p.id} className="flex min-h-12 items-center justify-between gap-3"><span>{p.label}</span><Button size="icon" variant="ghost" aria-label={`${p.label} 삭제`} onClick={() => update((x) => ({ pins: x.pins.filter((q) => q.id !== p.id) }))}><Trash2 size={17} /></Button></li>)}</ul>}
        <p className="mt-2 text-sm text-muted">핀과 완료 기록은 이 브라우저에만 저장됩니다.</p>
      </Section>
      <Section title="아직 싣지 않은 정보" id="missing"><ul className="divide-y divide-line border-y border-line">{missingCategories.map((m) => <li key={m.category} className="grid gap-x-4 py-3 sm:grid-cols-[8rem_1fr]"><strong>{poiCategoryLabel[m.category]}</strong><span className="text-text/85">{m.note}</span></li>)}</ul></Section>
      <div className="mt-6"><Notice>구역의 배치와 크기는 읽기 쉽게 정한 개념도입니다. 게임 내 좌표나 실제 거리를 뜻하지 않습니다.</Notice></div>
    </>
  );
}
