"use client";
import { Bookmark, Check, Link2, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useMounted, useUserData } from "@/lib/storage";

export function OwnToggle({ kind, id }: { kind: "ownedCharacters" | "ownedMotives"; id: string }) {
  const { data, toggle } = useUserData();
  const on = useMounted() && data[kind].includes(id);
  return <Button aria-pressed={on} variant={on ? "primary" : "outline"} onClick={() => toggle(kind, id)}>{on ? <Check size={17} /> : <Plus size={17} />}{on ? "보유 중" : "보유 표시"}</Button>;
}
export function BookmarkButton({ href }: { href: string }) {
  const { data, toggle } = useUserData();
  const on = useMounted() && data.bookmarks.includes(href);
  return <Button aria-pressed={on} onClick={() => toggle("bookmarks", href)}><Bookmark size={17} fill={on ? "currentColor" : "none"} />{on ? "북마크됨" : "북마크"}</Button>;
}
export function ShareButton({ path, label = "링크 복사" }: { path: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | string>("idle");
  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-2">
      <Button onClick={async () => {
        const url = new URL(path, window.location.origin).toString();
        try { await navigator.clipboard.writeText(url); setState("done"); setTimeout(() => setState("idle"), 2500); } catch { setState(url); }
      }}><Link2 size={17} />{state === "done" ? "복사했습니다" : label}</Button>
      <span className="sr-only" aria-live="polite">{state === "done" ? "링크를 복사했습니다" : ""}</span>
      {state !== "idle" && state !== "done" && <input readOnly className="field max-w-sm" aria-label="공유 주소" value={state} onFocus={(e) => e.target.select()} />}
    </span>
  );
}
