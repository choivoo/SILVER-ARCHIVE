import { ExternalLink } from "lucide-react";
import { sourceById } from "@/data/sources";
import { statusLabel } from "@/data/terms";
import type { Evidence, Status } from "@/types/schema";
import { cn } from "@/lib/utils";

const tone: Record<Status, string> = {
  official: "border-gold text-gold", verified: "border-ok text-ok", community: "border-silver text-silver", estimated: "border-warn text-warn", unverified: "border-bad text-bad",
};
export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return <span title={statusLabel[status].help} className={cn("inline-block whitespace-nowrap rounded-[3px] border px-1.5 py-px align-middle text-xs font-semibold leading-snug", tone[status], className)}>{statusLabel[status].ko}</span>;
}

/** 근거 표시: 상태, 확인일, 게임 버전, 출처. 펼쳐서 원문으로 이동한다. */
export function EvidenceNote({ evidence: e, className }: { evidence: Evidence; className?: string }) {
  return (
    <details className={cn("group text-sm", className)}>
      <summary className="flex min-h-11 list-none flex-wrap items-center gap-x-2 gap-y-1 text-muted hover:text-text [&::-webkit-details-marker]:hidden">
        <StatusBadge status={e.status} />
        <span>v{e.gameVersion} · {e.checkedAt} 확인 · 출처 {e.sources.length}건</span>
        <span className="text-gold underline underline-offset-4 group-open:hidden">보기</span>
      </summary>
      <div className="fade-in mt-1 border-l-2 border-line pl-3 pb-1">
        {e.note && <p className="mb-1.5 text-text/90">{e.note}</p>}
        <ul className="space-y-1">
          {e.sources.map((id) => {
            const s = sourceById.get(id);
            return s ? (
              <li key={id}>
                <a className="link inline-flex items-start gap-1" href={s.url} target="_blank" rel="noreferrer noopener">
                  {s.publisher} — {s.title}<ExternalLink size={13} className="mt-1.5 shrink-0" aria-label="새 창" />
                </a>
              </li>
            ) : null;
          })}
        </ul>
      </div>
    </details>
  );
}
