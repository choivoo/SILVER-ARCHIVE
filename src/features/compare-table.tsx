"use client";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/fields";

/** 항목을 골라 나란히 비교하는 공용 표 */
export function CompareTable({ noun, options, selected, onChange, rows, max = 4 }: { noun: string; options: { value: string; label: string }[]; selected: string[]; onChange: (ids: string[]) => void; rows: { label: string; cell: (id: string) => ReactNode }[]; max?: number }) {
  const label = (id: string) => options.find((o) => o.value === id)?.label ?? id;
  return (
    <>
      <div className="mb-6 max-w-sm">
        <SelectField label={`${noun} 추가 (최대 ${max})`} value="" onChange={(v) => v && selected.length < max && onChange([...selected, v])}
          options={[{ value: "", label: selected.length >= max ? "더 추가할 수 없습니다" : "선택하세요" }, ...(selected.length >= max ? [] : options.filter((o) => !selected.includes(o.value)))]} />
      </div>
      {selected.length < 2 && <p className="mb-4 text-muted">두 개 이상 고르면 차이를 비교하기 쉽습니다.</p>}
      {selected.length > 0 && (
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${noun} 비교표`}>
          <table className="table min-w-max">
            <thead><tr><th scope="col">항목</th>{selected.map((id) => <th key={id} scope="col" className="min-w-48"><span className="flex items-center justify-between gap-2 font-serif text-base text-text">{label(id)}<Button variant="ghost" size="icon" aria-label={`${label(id)} 빼기`} onClick={() => onChange(selected.filter((x) => x !== id))}><X size={16} /></Button></span></th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r.label}><th scope="row" className="sticky left-0 border-b! border-line! bg-ink">{r.label}</th>{selected.map((id) => <td key={id} className="max-w-72">{r.cell(id)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </>
  );
}
