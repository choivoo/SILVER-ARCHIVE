"use client";
import { regionEvidence, serverRegions } from "@/data/banners";
import { SelectField } from "@/components/ui/fields";
import { EvidenceNote } from "@/components/evidence";
import type { Banner } from "@/types/schema";
import { bannerPhase, countdown, formatKst, offsetOf, serverLocalToUtc } from "@/lib/time";
import { useNow, useUserData } from "@/lib/storage";

export function BannerCountdown({ banner, large = false }: { banner: Banner; large?: boolean }) {
  const now = useNow();
  const { data } = useUserData();
  if (!banner.startLocal) return <span className="font-semibold text-silver">상시 진행</span>;
  if (!now) return <span className="skeleton inline-block h-7 w-40" aria-label="남은 시간 계산 중" />;
  const offset = offsetOf(data.region);
  const phase = bannerPhase(banner, now, offset);
  const target = phase === "upcoming" ? banner.startLocal : banner.endLocal;
  if (phase === "ended") return <span className="font-semibold text-muted">종료</span>;
  if (!target) return <span className="font-semibold text-silver">진행 중 · 종료 시각 확인 중</span>;
  const at = serverLocalToUtc(target, offset);
  return (
    <span className="block" role="timer" aria-live="off">
      <span className={large ? "block text-3xl font-semibold tabular-nums text-gold sm:text-4xl" : "font-semibold tabular-nums text-gold"}>{countdown(at.getTime() - now.getTime())}</span>
      <span className="block text-sm text-muted">{phase === "upcoming" ? "시작" : "종료"} {formatKst(at)} (한국 시각)</span>
    </span>
  );
}

export function RegionPicker() {
  const { data, update } = useUserData();
  return (
    <div className="max-w-sm">
      <SelectField label="서버 지역" value={data.region} onChange={(region) => update(() => ({ region }))} options={serverRegions.map((r) => ({ value: r.id, label: r.label }))} />
      <EvidenceNote evidence={regionEvidence} />
    </div>
  );
}

/** 보는 시점에 맞춰 진행 중 / 예정 / 종료로 나눈다. */
export function PhaseGroup({ banners, phases, empty, render }: { banners: Banner[]; phases: string[]; empty: string; render: Record<string, React.ReactNode> }) {
  const now = useNow();
  const { data } = useUserData();
  if (!now) return <div className="skeleton h-40" aria-label="불러오는 중" />;
  const list = banners.filter((b) => phases.includes(bannerPhase(b, now, offsetOf(data.region))));
  return list.length ? <div className="grid gap-4 md:grid-cols-2">{list.map((b) => <div key={b.id}>{render[b.id]}</div>)}</div> : <p className="text-muted">{empty}</p>;
}
