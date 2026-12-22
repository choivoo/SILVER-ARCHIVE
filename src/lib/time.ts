import { resets, serverRegions, type RegionId } from "@/data/banners";
import type { Banner } from "@/types/schema";

export const offsetOf = (region: RegionId) => serverRegions.find((r) => r.id === region)!.offsetMinutes;

/** '서버 시간' 지역 시각을 절대 시각으로 바꾼다. */
export const serverLocalToUtc = (local: string, offsetMinutes: number) => new Date(Date.parse(`${local}Z`) - offsetMinutes * 60000);

export type BannerPhase = "active" | "upcoming" | "ended" | "permanent";
export function bannerPhase(b: Banner, now: Date, offsetMinutes: number): BannerPhase {
  if (!b.startLocal) return "permanent";
  if (now < serverLocalToUtc(b.startLocal, offsetMinutes)) return "upcoming";
  if (b.endLocal && now > serverLocalToUtc(b.endLocal, offsetMinutes)) return "ended";
  return "active";
}

/** 다음 초기화의 절대 시각 */
export function nextDailyReset(now: Date, offsetMinutes: number): Date {
  const day = 86400000;
  const shift = offsetMinutes * 60000 - resets.dailyHour * 3600000;
  return new Date((Math.floor((now.getTime() + shift) / day) + 1) * day - shift);
}
export function nextWeeklyReset(now: Date, offsetMinutes: number): Date {
  let d = nextDailyReset(now, offsetMinutes);
  while (new Date(d.getTime() + offsetMinutes * 60000).getUTCDay() !== resets.weeklyDay) d = new Date(d.getTime() + 86400000);
  return d;
}
/** 체크리스트 주기 식별자: 같은 주기면 같은 문자열 */
export const dailyKey = (now: Date, offset: number) => `d${nextDailyReset(now, offset).toISOString()}`;
export const weeklyKey = (now: Date, offset: number) => `w${nextWeeklyReset(now, offset).toISOString()}`;

export function countdown(ms: number): string {
  if (ms <= 0) return "종료";
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const hh = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${d > 0 ? `${d}일 ` : ""}${hh}:${mm}:${ss}`;
}
export const formatKst = (d: Date) =>
  new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", month: "long", day: "numeric", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(d);
