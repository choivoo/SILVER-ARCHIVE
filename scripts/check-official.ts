/**
 * 공식 공지 변화를 확인해 reports/에 검토용 보고서만 만든다.
 * 사이트 데이터는 절대 자동으로 바꾸지 않는다. 사람이 확인한 뒤 src/data를 직접 고친다.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { sources } from "../src/data/sources";

const STATE = "reports/official-state.json";
const API = "https://silverpalace.elementagames.com/server/index.php/home";
/** 공지 페이지는 빈 껍데기만 주므로 본문 데이터 주소로 바꾼다. X 게시물은 확인할 수 없어 뺀다. */
const newsId = (url: string) => new URL(url).searchParams.get("id");
const targets = sources.filter((s) => s.access === "direct" && newsId(s.url)).map((s) => ({ id: s.id, title: s.title, url: s.url, api: `${API}/news_detail?id=${newsId(s.url)}` }));
const headers = { "user-agent": "Mozilla/5.0 (compatible; announcement-checker)" };
const textOf = (html: string) => html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

async function main() {
const before = JSON.parse(await readFile(STATE, "utf8").catch(() => "{}")) as Record<string, string>;
const after: Record<string, string> = { ...before };
const lines: string[] = [];
const results = await Promise.all(targets.map(async (t) => {
  try {
    const res = await fetch(t.api, { signal: AbortSignal.timeout(15000), headers });
    if (!res.ok) return { t, state: `접속 실패 (HTTP ${res.status})` };
    const body = (await res.json()) as { data?: { content?: string } | "" };
    if (!body.data || !body.data.content) return { t, state: "본문 없음 (공지 삭제 또는 주소 변경)" };
    return { t, hash: createHash("sha256").update(textOf(body.data.content)).digest("hex") };
  } catch (e) { return { t, state: `접속 실패 (${e instanceof Error ? e.message : "알 수 없음"})` }; }
}));
let failed = 0;
for (const { t, hash, state } of results) {
  if (!hash) { failed++; lines.push(`- ${state}: ${t.title} ${t.url}`); continue; }
  lines.push(`- ${!before[t.id] ? "처음 기록" : before[t.id] === hash ? "변화 없음" : "**바뀜: 검토 필요**"}: ${t.title} ${t.url}`);
  after[t.id] = hash;
}
try {
  const res = await fetch(`${API}/news_list?lang=ko-kr&page=1&size=10`, { signal: AbortSignal.timeout(15000), headers });
  const list = ((await res.json()) as { data?: { list?: { id: string; title: string }[] } }).data?.list ?? [];
  const known = new Set(targets.map((t) => newsId(t.url)));
  const fresh = list.filter((n) => !known.has(n.id) && !n.title.includes("제재"));
  lines.push("", "출처에 없는 최근 공지:", ...(fresh.length ? fresh.map((n) => `- ${n.id}: ${n.title}`) : ["- 없음"]));
} catch { lines.push("", "최근 공지 목록을 받지 못했습니다."); }
await mkdir("reports", { recursive: true });
await writeFile(STATE, JSON.stringify(after, null, 2));
await writeFile("reports/official-check.md", `# 공식 공지 확인 ${new Date().toISOString()}\n\n${lines.join("\n")}\n\n바뀐 공지는 원문을 읽고 src/data를 직접 수정하세요.\n`);
console.log(lines.join("\n"));
console.log(`보고서: reports/official-check.md (${targets.length}건 중 ${failed}건 접속 실패)`);
if (failed === targets.length) process.exitCode = 2;
}
void main();
