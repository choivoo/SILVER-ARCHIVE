"use client";
import { useId, useState, type ReactNode } from "react";
import { clampNumber, cn } from "@/lib/utils";

export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: (id: string, hintId: string | undefined) => ReactNode }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-silver">{label}</label>
      {children(id, hint ? `${id}-h` : undefined)}
      {hint && <p id={`${id}-h`} className="mt-1 text-xs leading-relaxed text-muted">{hint}</p>}
    </div>
  );
}

/** 입력 중에는 그대로 두고, 값이 유효할 때만 상위로 전달한다. 범위를 벗어나면 오류를 표시한다. */
export function NumberField({ label, value, onChange, min = 0, max, step = 1, unit, hint }: { label: string; value: number; onChange: (v: number) => void; min?: number; max: number; step?: number; unit?: string; hint?: ReactNode }) {
  const [text, setText] = useState<string | null>(null);
  const shown = text ?? String(value);
  const n = Number(shown);
  const bad = shown.trim() === "" || !Number.isFinite(n) || n < min || n > max || (step === 1 && !Number.isInteger(n));
  return (
    <Field label={unit ? `${label} (${unit})` : label} hint={bad ? <span className="text-bad">{min.toLocaleString()}~{max.toLocaleString()} 사이의 {step === 1 ? "정수" : "수"}를 입력하세요.</span> : hint}>
      {(id, hintId) => (
        <input
          id={id} type="number" inputMode="decimal" min={min} max={max} step={step === 1 ? 1 : "any"} value={shown}
          aria-invalid={bad} aria-describedby={bad ? `${id}-h` : hintId} className={cn("field", bad && "border-bad")}
          onChange={(e) => {
            setText(e.target.value);
            const v = Number(e.target.value);
            if (e.target.value.trim() !== "" && Number.isFinite(v) && v >= min && v <= max && (step !== 1 || Number.isInteger(v))) onChange(v);
          }}
          onBlur={() => {
            const v = clampNumber(shown, min, max, value);
            onChange(step === 1 ? Math.trunc(v) : v);
            setText(null);
          }}
        />
      )}
    </Field>
  );
}

export function SelectField<T extends string>({ label, value, onChange, options, hint }: { label: string; value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; hint?: ReactNode }) {
  return (
    <Field label={label} hint={hint}>
      {(id, hintId) => (
        <select id={id} aria-describedby={hintId} className="field" value={value} onChange={(e) => onChange(e.target.value as T)}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      )}
    </Field>
  );
}

export function Chips<T extends string>({ label, options, selected, onToggle }: { label: string; options: { value: T; label: string }[]; selected: T[]; onToggle: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="w-full text-sm font-semibold text-silver sm:w-16" aria-hidden>{label}</span>
      {options.map((o) => {
        const on = selected.includes(o.value);
        return (
          <button key={o.value} type="button" aria-pressed={on} onClick={() => onToggle(o.value)}
            className={cn("min-h-11 rounded-[4px] border px-3 text-sm transition-colors sm:min-h-9", on ? "border-gold bg-gold text-ink font-semibold" : "border-line text-text hover:border-gold")}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
