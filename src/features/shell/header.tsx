"use client";
import { ChevronDown, Menu, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { navGroups } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SearchDialog } from "./search-dialog";

function DesktopGroup({ group, active }: { group: (typeof navGroups)[number]; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, [open]);
  const cls = cn("flex h-11 items-center gap-0.5 border-b-2 px-2 text-[.93rem] whitespace-nowrap transition-colors hover:text-gold xl:px-2.5", active ? "border-gold text-gold" : "border-transparent");
  if (!group.items) return <li><Link href={group.href} className={cls} aria-current={active ? "page" : undefined}>{group.label}</Link></li>;
  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" className={cls} aria-expanded={open} onClick={() => setOpen(true)}>{group.label}<ChevronDown size={14} className={cn("transition-transform", open && "rotate-180")} aria-hidden /></button>
      {open && (
        <ul className="fade-in absolute left-0 top-full z-40 min-w-48 rounded-b-md border border-line border-t-gold bg-panel py-1.5 shadow-2xl">
          {group.items.map((i) => <li key={i.href}><Link href={i.href} onClick={() => setOpen(false)} className="block px-4 py-2 text-[.95rem] hover:bg-card hover:text-gold">{i.label}</Link></li>)}
        </ul>
      )}
    </li>
  );
}

export function Header() {
  const path = usePathname();
  const owner = (() => {
    const p = path.endsWith("/") ? path : `${path}/`;
    const hit = navGroups.find((g) => g.items?.some((i) => i.href === p) || g.href === p);
    return hit ?? navGroups.find((g) => g.href !== "/" && p.startsWith(g.href.split("?")[0]!));
  })();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4">
        <Link href="/" className="mr-auto flex min-h-11 flex-col justify-center whitespace-nowrap leading-none lg:mr-4">
          <span className="font-display text-[1.35rem] font-semibold tracking-[.06em] text-gold max-[340px]:text-lg">SILVER ARCHIVE</span>
          <span className="mt-0.5 text-[.72rem] text-silver">실버 팰리스 공략 기록소</span>
        </Link>
        <nav aria-label="주 메뉴" className="hidden flex-1 lg:block"><ul className="flex items-center">{navGroups.slice(1).map((g) => <DesktopGroup key={g.label} group={g} active={g === owner} />)}</ul></nav>
        <SearchDialog />
        <Link href="/dashboard/" className="hidden size-11 place-items-center text-silver hover:text-gold xs:grid" aria-label="내 계정"><User size={20} /></Link>
        <Dialog>
          <DialogTrigger className="grid size-11 place-items-center text-silver hover:text-gold lg:hidden" aria-label="메뉴 열기"><Menu size={22} /></DialogTrigger>
          <DialogContent title="메뉴">
            <nav aria-label="모바일 메뉴">
              <ul className="divide-y divide-line">
                {[...navGroups, { label: "내 계정", href: "/dashboard/" }].map((g) => (
                  <li key={g.label} className="py-1">
                    {"items" in g && g.items ? (
                      <details open={g === owner}>
                        <summary className="flex min-h-11 list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">{g.label}<ChevronDown size={16} className="text-gold" aria-hidden /></summary>
                        <ul className="grid grid-cols-1 pb-2 xs:grid-cols-2">{g.items.map((i) => <li key={i.href}><DialogClose asChild><Link href={i.href} className="flex min-h-11 items-center pl-3 text-text/90 hover:text-gold">{i.label}</Link></DialogClose></li>)}</ul>
                      </details>
                    ) : <DialogClose asChild><Link href={g.href} className="flex min-h-11 items-center font-semibold hover:text-gold">{g.label}</Link></DialogClose>}
                  </li>
                ))}
              </ul>
            </nav>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
