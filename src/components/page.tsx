import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({ title, lead, children, crumbs }: { title: string; lead?: ReactNode; children?: ReactNode; crumbs?: { href: string; label: string }[] }) {
  return (
    <header className="mb-8 border-b border-line pb-6">
      {crumbs && (
        <nav aria-label="현재 위치" className="mb-2 text-sm text-muted">
          {crumbs.map((c) => <span key={c.href}><Link href={c.href} className="inline-block py-1 hover:text-gold">{c.label}</Link><span className="mx-2" aria-hidden>/</span></span>)}
          <span aria-current="page">{title}</span>
        </nav>
      )}
      <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
      {lead && <p className="mt-3 max-w-3xl text-muted">{lead}</p>}
      {children}
    </header>
  );
}
export function Section({ id, title, action, children, className }: { id?: string; title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-t` : undefined} className={cn("mt-12", className)}>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <h2 id={id ? `${id}-t` : undefined} className="text-2xl font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
export const Missing = ({ children = "정보 확인 중" }: { children?: ReactNode }) => <span className="text-muted italic">{children}</span>;
export function Notice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "warn" }) {
  return <div className={cn("border-l-2 bg-panel px-4 py-3 text-[.95rem]", tone === "warn" ? "border-warn" : "border-silver")}>{children}</div>;
}
