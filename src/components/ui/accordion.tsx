"use client";
import * as A from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function Accordion({ items, defaultOpen }: { items: { id: string; title: ReactNode; body: ReactNode }[]; defaultOpen?: string[] }) {
  return (
    <A.Root type="multiple" defaultValue={defaultOpen ?? []} className="divide-y divide-line border-y border-line">
      {items.map((i) => (
        <A.Item key={i.id} value={i.id}>
          <A.Header asChild>
            <h3 className="font-sans">
              <A.Trigger className="flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left font-semibold hover:text-gold">
                {i.title}
                <ChevronDown className="chev shrink-0 text-gold transition-transform" size={18} aria-hidden />
              </A.Trigger>
            </h3>
          </A.Header>
          <A.Content className="fade-in pb-5 text-text/90">{i.body}</A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
