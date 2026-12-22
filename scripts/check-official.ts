/**
 * 공식 공지 변화를 확인해 reports/에 검토용 보고서만 만든다.
 * 사이트 데이터는 절대 자동으로 바꾸지 않는다. 사람이 확인한 뒤 src/data를 직접 고친다.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { sources } from "../src/data/sources";

const STATE = "reports/official-state.json";
const targets = sources.filter((s) => s.type === "official").map((s) => ({ id: s.id, title: s.title, url: s.url }));
const textOf = (html: string) => html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

async function main() {
const before = JSON.parse(await readFile(STATE, "utf8").catch(() => "{}")) as Record<string, string>;
const after: Record<string, string> = { ...before };
const lines: string[] = [];
const results = await Promise.all(targets.map(async (t) => {
  try {
    const res = await fetch(t.url, { signal: AbortSignal.timeout(15000), headers: { "user-agent": "Mozilla/5.0 (compatible; announcement-checker)" } });
    if (!res.ok) return { t, state: `접속 실패 (HTTP ${res.status})` };
    return { t, hash: createHash("sha256").update(textOf(await res.text())).digest("hex") };
  } catch (e) { return { t, state: `접속 실패 (${e instanceof Error ? e.message : "알 수 없음"})` }; }
}));
let failed = 0;
for (const { t, hash, state } of results) {
  if (!hash) { failed++; lines.push(`- ${state}: ${t.title} ${t.url}`); continue; }
  lines.push(`- ${!before[t.id] ? "처음 기록" : before[t.id] === hash ? "변화 없음" : "**바뀜: 검토 필요**"}: ${t.title} ${t.url}`);
  after[t.id] = hash;
}
await mkdir("reports", { recursive: true });
await writeFile(STATE, JSON.stringify(after, null, 2));
await writeFile("reports/official-check.md", `# 공식 공지 확인 ${new Date().toISOString()}\n\n${lines.join("\n")}\n\n바뀐 공지는 원문을 읽고 src/data를 직접 수정하세요.\n`);
console.log(lines.join("\n"));
console.log(`보고서: reports/official-check.md (${targets.length}건 중 ${failed}건 접속 실패)`);
if (failed === targets.length) process.exitCode = 2;
}
void main();
