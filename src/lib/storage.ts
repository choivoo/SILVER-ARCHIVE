"use client";
import { useCallback, useSyncExternalStore } from "react";
import { z } from "zod";
import { rotationStepSchema } from "@/types/schema";

/**
 * 브라우저 저장소. 하나의 키에 버전과 함께 저장한다.
 * 구조를 바꾸면 STORAGE_VERSION을 올리고 migrations에 변환 함수를 추가한다.
 */
export const STORAGE_KEY = "silver-archive";
export const STORAGE_VERSION = 2;

const ids = z.array(z.string().max(80)).max(1000);
const amount = z.number().min(0).max(100_000_000);
export const userDataSchema = z.object({
  ownedCharacters: ids.default([]),
  ownedMotives: ids.default([]),
  bookmarks: ids.default([]),
  collected: ids.default([]),
  region: z.enum(["asia", "america", "europe"]).default("asia"),
  resources: z.object({ crystals: amount.default(0), tickets: amount.default(0), ounce: amount.default(0) }).default({ crystals: 0, tickets: 0, ounce: 0 }),
  goals: z.array(z.object({ id: z.string(), text: z.string().max(120), done: z.boolean() })).max(100).default([]),
  checklist: z.object({ dailyKey: z.string(), weeklyKey: z.string(), done: ids, hidden: ids, custom: z.array(z.object({ id: z.string(), text: z.string().max(80), cycle: z.enum(["daily", "weekly"]) })).max(50) })
    .default({ dailyKey: "", weeklyKey: "", done: [], hidden: [], custom: [] }),
  pins: z.array(z.object({ id: z.string(), x: z.number(), y: z.number(), label: z.string().max(60) })).max(300).default([]),
  rotation: z.array(rotationStepSchema).max(40).default([]),
  seenUpdate: z.string().default(""),
});
export type UserData = z.infer<typeof userDataSchema>;
export const defaultUserData: UserData = userDataSchema.parse({});

type Raw = Record<string, unknown>;
/** migrations[n] = 버전 n 데이터를 n+1로 변환 */
export const migrations: Record<number, (d: Raw) => Raw> = {
  1: ({ owned, ...rest }) => ({ ...rest, ownedCharacters: rest.ownedCharacters ?? owned ?? [] }),
};

export function parseStored(text: string | null): UserData {
  if (!text) return defaultUserData;
  try {
    const raw = JSON.parse(text) as { version?: number; data?: Raw };
    let data = raw.data ?? {};
    for (let v = raw.version ?? 1; v < STORAGE_VERSION; v++) data = migrations[v]?.(data) ?? data;
    const whole = userDataSchema.safeParse(data);
    if (whole.success) return whole.data;
    // 일부 필드가 깨졌더라도 나머지는 살린다.
    const saved = Object.fromEntries(Object.entries(userDataSchema.shape).flatMap(([k, s]) => { const r = s.safeParse(data[k]); return r.success ? [[k, r.data]] : []; }));
    return userDataSchema.parse(saved);
  } catch {
    return defaultUserData;
  }
}
export const serialize = (data: UserData) => JSON.stringify({ version: STORAGE_VERSION, data });

const listeners = new Set<() => void>();
let cacheText: string | null | undefined;
let cache: UserData = defaultUserData;
let memoryOnly: string | null = null;

const readText = () => { try { return window.localStorage.getItem(STORAGE_KEY) ?? memoryOnly; } catch { return memoryOnly; } };
function snapshot(): UserData {
  const text = readText();
  if (text !== cacheText) { cacheText = text; cache = parseStored(text); }
  return cache;
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => { listeners.delete(fn); window.removeEventListener("storage", fn); };
}
export function writeUserData(next: UserData) {
  const text = serialize(next);
  memoryOnly = text;
  try { window.localStorage.setItem(STORAGE_KEY, text); } catch { /* 저장이 막힌 브라우저에서는 이 탭에서만 유지 */ }
  listeners.forEach((l) => l());
}

export function useUserData() {
  const data = useSyncExternalStore(subscribe, snapshot, () => defaultUserData);
  const update = useCallback((fn: (d: UserData) => Partial<UserData>) => { const now = snapshot(); writeUserData({ ...now, ...fn(now) }); }, []);
  const toggle = useCallback((key: "ownedCharacters" | "ownedMotives" | "bookmarks" | "collected", id: string) => update((d) => ({ [key]: d[key].includes(id) ? d[key].filter((x) => x !== id) : [...d[key], id] })), [update]);
  return { data, update, toggle };
}
const noop = () => () => {};
/** 정적 HTML과 첫 렌더를 일치시키기 위한 마운트 여부 */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

let nowValue = 0;
const subscribeNow = (fn: () => void) => { nowValue = Date.now(); const t = setInterval(() => { nowValue = Date.now(); fn(); }, 1000); return () => clearInterval(t); };
/** 1초마다 갱신되는 현재 시각. 서버 렌더에서는 null */
export function useNow(): Date | null {
  const v = useSyncExternalStore(subscribeNow, () => nowValue || (nowValue = Date.now()), () => 0);
  return v ? new Date(v) : null;
}
const subscribeUrl = (fn: () => void) => {
  // 같은 페이지에서 쿼리만 바뀌는 이동(pushState)은 popstate가 오지 않아 Navigation API도 함께 듣는다.
  const nav = (window as { navigation?: EventTarget }).navigation;
  window.addEventListener("popstate", fn);
  nav?.addEventListener("currententrychange", fn);
  return () => { window.removeEventListener("popstate", fn); nav?.removeEventListener("currententrychange", fn); };
};
/** 정적 내보내기에서 쿼리 문자열을 읽는다 */
export const useQuery = () => new URLSearchParams(useSyncExternalStore(subscribeUrl, () => window.location.search, () => ""));
