"use client";
import { X } from "lucide-react";
import Link from "next/link";
import { updates } from "@/data/updates";
import { useMounted, useUserData } from "@/lib/storage";

/** 마지막으로 닫은 소식보다 새 소식이 있으면 한 번 보여 준다. */
export function UpdateNotice() {
  const mounted = useMounted();
  const { data, update } = useUserData();
  const latest = updates[0];
  if (!mounted || !latest || data.seenUpdate === latest.id) return null;
  return (
    <aside aria-label="새 소식" className="border-b border-line bg-panel">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 text-sm">
        <p className="flex-1 py-2"><span className="mr-2 font-semibold text-gold">새 소식</span><Link href="/updates/" className="hover:text-gold">{latest.title}</Link></p>
        <button type="button" className="grid size-11 place-items-center text-muted hover:text-gold" aria-label="새 소식 닫기" onClick={() => update(() => ({ seenUpdate: latest.id }))}><X size={16} /></button>
      </div>
    </aside>
  );
}
