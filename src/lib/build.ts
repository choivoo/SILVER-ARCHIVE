import { z } from "zod";
import { characterById } from "@/data/characters";
import { equipmentById } from "@/data/equipment";
import { motiveById } from "@/data/motives";

export const buildSchema = z.object({
  c: z.string().refine((id) => characterById.has(id)),
  l: z.number().int().min(1).max(80),
  m: z.string().refine((id) => id === "" || motiveById.has(id)),
  s: z.string().refine((id) => id === "" || equipmentById.has(id)),
  n: z.string().max(200),
});
export type Build = z.infer<typeof buildSchema>;
export const encodeBuild = (b: Build) => new URLSearchParams({ c: b.c, l: String(b.l), m: b.m, s: b.s, n: b.n }).toString();
/** 공유 주소는 누구나 고칠 수 있으므로 저장된 항목만 통과시킨다. */
export function decodeBuild(q: URLSearchParams): Build | null {
  const r = buildSchema.safeParse({ c: q.get("c") ?? "", l: Number(q.get("l") ?? 80), m: q.get("m") ?? "", s: q.get("s") ?? "", n: q.get("n") ?? "" });
  return r.success ? r.data : null;
}
