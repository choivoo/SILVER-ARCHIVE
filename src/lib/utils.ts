import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const pct = (v: number, digits = 1) => `${(v * 100).toFixed(digits)}%`;
export const num = (v: number) => v.toLocaleString("ko-KR");
/** 입력값을 안전한 범위의 수로 바꾼다. 숫자가 아니면 fallback. */
export function clampNumber(value: unknown, min: number, max: number, fallback = min): number {
  const n = typeof value === "number" ? value : Number.parseFloat(String(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}
export const clampInt = (value: unknown, min: number, max: number, fallback = min) => Math.trunc(clampNumber(value, min, max, fallback));

/** 받침에 맞는 조사를 붙인다. josa("그림", "이", "가") → "그림이" */
export function josa(word: string, withFinal: string, without: string): string {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const final = code >= 0 && code <= 11171 ? code % 28 : 0;
  const useFinal = final !== 0 && !(withFinal === "으로" && final === 8);
  return word + (useFinal ? withFinal : without);
}
