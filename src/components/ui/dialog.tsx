"use client";
import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

export function DialogContent({ title, description, children, className }: { title: string; description?: string; children: ReactNode; className?: string }) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px]" />
      <D.Content
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn("fade-in fixed inset-x-3 top-[6vh] z-50 mx-auto flex max-h-[86vh] max-w-2xl flex-col rounded-md border border-gold/50 bg-panel p-5 shadow-2xl", className)}
      >
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <D.Title className="font-serif text-xl">{title}</D.Title>
            {description && <D.Description className="mt-1 text-sm text-muted">{description}</D.Description>}
          </div>
          <D.Close className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center text-silver hover:text-gold" aria-label="닫기"><X size={20} /></D.Close>
        </div>
        <div className="-mx-1 min-h-0 overflow-y-auto px-1 pb-1">{children}</div>
      </D.Content>
    </D.Portal>
  );
}
