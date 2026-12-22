import { afterEach, describe, expect, it, vi } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { banners } from "@/data/banners";
import { characters } from "@/data/characters";
import { guides } from "@/data/guides";
import { motives } from "@/data/motives";
import { equipmentSets } from "@/data/equipment";
import { updates } from "@/data/updates";
import { validateData } from "@/data/validate";
import { rotations, teams } from "@/data/teams";
import { pois } from "@/data/world";
import { decodeBuild, encodeBuild } from "@/lib/build";
import { defenseFactor, hitDamage, marginalGains, rotationDamage, type DamageInput } from "@/lib/damage";
import { planLevels } from "@/lib/leveling";
import { decodeRotation, encodeRotation, findIssues, generateRotation, optimizeRotation, timeline } from "@/lib/rotation";
import { search } from "@/lib/search";
import { defaultUserData, parseStored, serialize } from "@/lib/storage";
import { analyzeTeam, decodeTeam, encodeTeam, recommendTeams, type RecommendInput } from "@/lib/team";
import { bannerPhase, countdown, dailyKey, nextDailyReset, nextWeeklyReset, serverLocalToUtc, weeklyKey } from "@/lib/time";
import { josa } from "@/lib/utils";
import type { RotationStep } from "@/types/schema";

describe("데이터", () => {
  it("스키마와 상호 참조에 문제가 없다", () => expect(validateData()).toEqual([]));
  it("업데이트 글의 등록 수가 실제와 같다", () => {
    const text = updates.find((u) => u.id === "site-1-0")!.items.join(" ");
    expect(text).toContain(`캐릭터 ${characters.length}명`); expect(text).toContain(`동기 ${motives.length}종`); expect(text).toContain(`장비 세트 ${equipmentSets.length}종`); expect(text).toContain(`${pois.filter((p) => p.category === "safe").length}개`);
  });
  it("공략 본문이 모두 있고 내부 링크가 실제 페이지를 가리킨다", () => {
    const dynamic: Record<string, string[]> = { characters: characters.map((c) => c.id), teams: teams.map((t) => t.id), guides: guides.map((g) => g.slug) };
    expect(readdirSync("content/guides").sort()).toEqual(guides.map((g) => `${g.slug}.mdx`).sort());
    for (const g of guides) for (const [, href] of readFileSync(`content/guides/${g.slug}.mdx`, "utf8").matchAll(/\]\((\/[^)]*)\)/g)) {
      const path = href!.split(/[?#]/)[0]!; const [a, b] = path.split("/").filter(Boolean);
      expect(existsSync(`src/app${path}page.tsx`) || (a !== undefined && b !== undefined && dynamic[a]?.includes(b)), `${g.slug} → ${href}`).toBeTruthy();
    }
  });
});
describe("시간", () => {
  const b = banners[0]!;
  it("서버 지역별로 배너 상태가 갈린다", () => {
    const end = serverLocalToUtc(b.endLocal!, 480);
    expect(bannerPhase(b, new Date(end.getTime() + 1000), 480)).toBe("ended");
    expect(bannerPhase(b, new Date(end.getTime() + 1000), -300)).toBe("active");
    expect(bannerPhase(b, new Date("2026-12-01T00:00:00Z"), 480)).toBe("upcoming");
    expect(bannerPhase({ ...b, startLocal: null }, new Date(), 480)).toBe("permanent");
  });
  it("일일 초기화는 서버 04:00, 정각이면 다음 날", () => {
    expect(nextDailyReset(new Date("2026-12-22T19:59:59Z"), 480).toISOString()).toBe("2026-12-22T20:00:00.000Z");
    expect(nextDailyReset(new Date("2026-12-22T20:00:00Z"), 480).toISOString()).toBe("2026-12-23T20:00:00.000Z");
    expect(nextDailyReset(new Date("2026-12-22T08:00:00Z"), -300).toISOString()).toBe("2026-12-22T09:00:00.000Z");
  });
  it("주간 초기화는 월요일", () => { const d = nextWeeklyReset(new Date("2026-12-22T00:00:00Z"), 480); expect(d.toISOString()).toBe("2026-12-27T20:00:00.000Z"); expect(new Date(d.getTime() + 480 * 60000).getUTCDay()).toBe(1); });
  it("주기 키가 초기화 전후로 바뀐다", () => { const a = new Date("2026-12-27T19:59:00Z"), c = new Date("2026-12-27T20:01:00Z"); expect(dailyKey(a, 480)).not.toBe(dailyKey(c, 480)); expect(weeklyKey(a, 480)).not.toBe(weeklyKey(c, 480)); });
  it("남은 시간 표기", () => { expect(countdown(0)).toBe("종료"); expect(countdown(90061000)).toBe("1일 01:01:01"); expect(countdown(59000)).toBe("00:00:59"); });
});
describe("파티", () => {
  it("공유 주소를 왕복하고 중복·없는 id를 버린다", () => { const t = ["rex", null, "gratia", "lorin"]; expect(decodeTeam(encodeTeam(t))).toEqual(t); expect(decodeTeam("rex.rex.<script>.gratia.lorin")).toEqual(["rex", null, null, "gratia"]); expect(decodeTeam(null)).toEqual([null, null, null, null]); });
  it("분석: 등록 편성과 생존 부재", () => { expect(analyzeTeam([])).toEqual([]); expect(analyzeTeam(teams[0]!.members).some((f) => f.topic === "알려진 편성")).toBe(true); expect(analyzeTeam(["rex"]).some((f) => f.topic === "생존" && f.verdict === "warn")).toBe(true); });
  const base: Omit<RecommendInput, "owned"> = { ownedMotives: [], lead: null, playstyle: "any", investment: "f2p", enemyId: null };
  it("4명 미만이면 비고, 보유하지 않은 캐릭터를 쓰지 않는다", () => {
    expect(recommendTeams({ ...base, owned: ["rex", "gratia", "lorin"] })).toEqual([]);
    const owned = ["detective", "lorin", "alf", "firtho", "susan", "cordelia"];
    const r = recommendTeams({ ...base, owned });
    expect(r.length).toBeGreaterThan(0);
    for (const x of r) { expect(new Set(x.members).size).toBe(4); expect(x.members.every((m) => owned.includes(m))).toBe(true); }
  });
  it("출시 전 캐릭터 제외, 보유하지 않은 중심 캐릭터는 결과 없음", () => { const owned = ["red-rose", "detective", "lorin", "alf", "firtho"]; expect(recommendTeams({ ...base, owned }).every((x) => !x.members.includes("red-rose"))).toBe(true); expect(recommendTeams({ ...base, owned, lead: "rex" })).toEqual([]); });
  it("보스 내성 속성 딜러를 뒤로 미룬다", () => { const owned = ["cinderella", "detective", "captain-kaboom", "cynthia-ii", "firtho"]; const r = recommendTeams({ ...base, owned, enemyId: "quarterback" }); expect(r[0]!.members).toContain("detective"); expect(r[0]!.members).not.toContain("cinderella"); });
});
describe("사이클", () => {
  const s = (characterId: string, p: Partial<RotationStep> = {}): RotationStep => ({ characterId, action: "skill", duration: 2, resourceCost: null, resourceGain: null, buffName: null, buffDuration: null, cooldown: null, note: "", ...p });
  it("시간 합산과 가정 표시", () => { const t = timeline([s("rex"), s("rex", { duration: null })]); expect(t.total).toBe(4); expect(t.hasAssumed).toBe(true); expect(timeline([]).total).toBe(0); });
  it("재사용 대기·자원·버프 문제를 찾는다", () => {
    const k = findIssues([s("gratia", { buffName: "보호", buffDuration: 1, resourceGain: 1 }), s("rex", { cooldown: 10, resourceCost: 3 }), s("rex", { cooldown: 10 })]).map((i) => i.kind);
    expect(k).toEqual(expect.arrayContaining(["buff", "resource", "cooldown"]));
  });
  it("최적화는 동작을 잃지 않고 딜러를 마지막에 둔다", () => { const x = [s("rex"), s("gratia"), s("rex", { action: "ultimate" }), s("grimm")]; const o = optimizeRotation(x); expect(o).toHaveLength(4); expect(o.at(-1)!.characterId).toBe("rex"); expect(optimizeRotation(o)).toEqual(o); });
  it("모든 파티에서 초안을 만든다", () => { for (const t of teams) { const g = generateRotation(t.members); expect(g.length).toBeGreaterThan(0); expect(g.every((x) => t.members.includes(x.characterId))).toBe(true); } });
  it("공유 주소 왕복과 위조 차단", () => { const r = rotations[0]!.steps; expect(decodeRotation(encodeRotation(r))).toEqual(r); expect(decodeRotation("!!!")).toBeNull(); expect(decodeRotation(encodeRotation([s("없는캐릭터")]))).toBeNull(); expect(decodeRotation("a".repeat(20001))).toBeNull(); });
});
describe("피해량·육성", () => {
  const i: DamageInput = { attackerLevel: 80, atk: 1000, atkBonus: 0.5, flatAtk: 100, critRate: 0.5, critDamage: 1, damageBonus: 0.2, amplify: 0, targetDefense: 1000, defenseIgnore: 0, resistance: 0.1, penetration: 0, stunMultiplier: 1, resonance: false };
  it("손으로 계산한 값과 같다", () => { expect(defenseFactor(80, 1000, 0)).toBe(0.5); const h = hitDamage(i, 2); expect(h.normal).toBeCloseTo(1600 * 2 * 1.2 * 0.9 * 0.5, 8); expect(h.crit).toBeCloseTo(h.normal * 2, 8); expect(h.expected).toBeCloseTo(h.normal * 1.5, 8); });
  it("치명타 100% 초과분은 이득이 없고 공명은 방어를 무시한다", () => { expect(marginalGains({ ...i, critRate: 1 }).find((g) => g.label.startsWith("치명타 확률"))!.gain).toBe(0); expect(hitDamage({ ...i, resonance: true }, 1).normal).toBeCloseTo(hitDamage(i, 1).normal * 2, 8); });
  it("시간이 없으면 DPS를 만들지 않는다", () => { const h = [{ label: "a", multiplier: 1, count: 2 }]; expect(rotationDamage(i, h, null).dps).toBeNull(); expect(rotationDamage(i, h, 0).dps).toBeNull(); expect(rotationDamage(i, h, 10).dps).toBeCloseTo(rotationDamage(i, h, null).dpr / 10, 8); });
  it("육성 비용 합계와 자료 없는 구간", () => { const p = planLevels(1, 80); expect([p.exp, p.levelOunce, p.breakOunce, p.totalOunce]).toEqual([4771400, 1145140, 354000, 1499140]); expect(planLevels(33, 45).exp).toBeNull(); expect(planLevels(33, 45).breakOunce).toBe(30000); expect(planLevels(30, 40).breakOunce).toBe(18000); expect(planLevels(60, 80).levelOunce).toBe(670200); expect(planLevels(60, 60).totalOunce).toBe(0); expect(() => planLevels(50, 40)).toThrow(); expect(() => planLevels(0, 81)).toThrow(); });
});
describe("저장소·공유·검색", () => {
  afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });
  it("왕복, 손상, v1 이전", () => {
    expect(parseStored(serialize({ ...defaultUserData, bookmarks: ["/x/"] })).bookmarks).toEqual(["/x/"]);
    expect(parseStored("{깨짐")).toEqual(defaultUserData); expect(parseStored(null)).toEqual(defaultUserData);
    expect(parseStored(JSON.stringify({ version: 1, data: { owned: ["rex"] } })).ownedCharacters).toEqual(["rex"]);
    const part = parseStored(JSON.stringify({ version: 2, data: { ownedCharacters: ["rex"], region: "moon" } })); expect(part.ownedCharacters).toEqual(["rex"]); expect(part.region).toBe("asia");
  });
  it("빌드 주소 왕복과 검증", () => { const b = { c: "rex", l: 70, m: "ordinance", s: "", n: "공명 50% & 더?" }; expect(decodeBuild(new URLSearchParams(encodeBuild(b)))).toEqual(b); expect(decodeBuild(new URLSearchParams("c=nope"))).toBeNull(); expect(decodeBuild(new URLSearchParams("c=rex&l=999"))).toBeNull(); });
  it("한·영·일 이름과 빈 검색", () => { for (const q of ["신데렐라", "cinderella", "CINDER"]) expect(search(q)[0]!.title).toBe("신데렐라"); const ja = characters.find((c) => c.nameJa)!; expect(search(ja.nameJa!).some((r) => r.title === ja.nameKo)).toBe(true); expect(search("  ")).toEqual([]); expect(search("ㅁㄴㅇㄹ없음")).toEqual([]); });
  it("조사", () => { expect(josa("그림", "이", "가")).toBe("그림이"); expect(josa("렉스", "은", "는")).toBe("렉스는"); });
});
