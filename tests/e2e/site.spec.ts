import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const routes = ["/", "/characters/", "/characters/cinderella/", "/characters/red-rose/", "/characters/compare/", "/motives/", "/motives/burning-stone/", "/motives/compare/", "/equipment/", "/tier-list/", "/banners/", "/teams/", "/teams/cinderella-standard/", "/teams/builder/?t=rex.lorin.grimm.gratia", "/teams/recommend/", "/combat/", "/combat/rotations/", "/bosses/", "/bosses/quarterback/", "/guides/", "/guides/beginner/", "/tools/", "/tools/gacha/", "/tools/simulator/", "/tools/planner/", "/tools/reroll/", "/tools/damage/", "/tools/upgrade/", "/tools/build/", "/checklist/", "/map/", "/dashboard/", "/updates/", "/search/?q=신데렐라", "/sources/"];
const watch = (page: Page) => { const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message)); page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); }); return errors; };

for (const route of routes) {
  test(`화면 ${route}`, async ({ page }, info) => {
    const errors = watch(page);
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".skeleton")).toHaveCount(0);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over, "가로 넘침").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
    if (info.project.name === "desktop" || info.project.name === "mobile") {
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    }
  });
}

test("없는 주소는 404 안내", async ({ page }) => { const r = await page.goto("/nope/"); expect(r!.status()).toBe(404); await expect(page.getByText("단서가 여기서 끊겼습니다")).toBeVisible(); });

test("검색으로 캐릭터를 찾아 이동", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "사이트 검색" }).click();
  await page.getByRole("searchbox", { name: "검색어" }).fill("gratia");
  await page.getByRole("dialog").getByRole("link", { name: /그라티아/ }).first().click();
  await expect(page).toHaveURL(/characters\/gratia/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("보유 캐릭터 저장이 추천과 대시보드에 이어진다", async ({ page }) => {
  await page.goto("/teams/recommend/");
  await page.getByRole("button", { name: /무료 획득/ }).click();
  await expect(page.getByRole("heading", { name: /1순위/ })).toBeVisible();
  await page.goto("/dashboard/");
  await expect(page.getByRole("group", { name: "보유 캐릭터" }).getByRole("button", { name: "탐정" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/characters/detective/");
  await expect(page.getByRole("button", { name: "보유 중" })).toBeVisible();
});

test("체크리스트는 새로고침 뒤에도 유지되고 초기화 시각에 풀린다", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-22T10:00:00Z") });
  await page.goto("/checklist/");
  const box = page.getByRole("checkbox", { name: /활력 쓰기/ });
  const weekly = page.getByRole("checkbox", { name: /힐베르트/ });
  await box.check(); await weekly.check();
  await page.reload();
  await expect(box).toBeChecked();
  await page.clock.setSystemTime(new Date("2026-12-22T20:00:05Z"));
  await page.clock.runFor(2000);
  await expect(box).not.toBeChecked();
  await expect(weekly).toBeChecked();
});

test("뽑기 계산기 입력이 결과에 반영된다", async ({ page }) => {
  await page.goto("/tools/gacha/");
  await page.getByLabel(/이번에 할 뽑기/).fill("100");
  await expect(page.getByTestId("gacha-probability")).toHaveText(/^100/);
  await page.getByLabel(/이번에 할 뽑기/).fill("1");
  await expect(page.getByTestId("gacha-probability")).toHaveText(/^0\.4/);
});

test("사이클 편집, 재생, 공유 주소", async ({ page }) => {
  await page.goto("/combat/rotations/?t=rex.lorin.grimm.gratia");
  const items = page.locator("#edit ol > li");
  await expect(items.first()).toBeVisible();
  const n = await items.count();
  expect(n).toBeGreaterThan(3);
  await page.getByRole("button", { name: "동작 추가" }).click();
  await expect(items).toHaveCount(n + 1);
  await page.getByRole("button", { name: "재생", exact: true }).click();
  await expect(page.getByRole("button", { name: "멈춤" })).toBeVisible();
  await page.getByRole("button", { name: "브라우저에 저장" }).click();
  await page.goto("/combat/rotations/");
  await expect(items).toHaveCount(n + 1);
  await page.goto("/combat/rotations/?r=broken");
  await expect(page.getByText("공유 링크를 읽지 못했습니다", { exact: false })).toBeVisible();
});

test("지도: 구역 선택, 완료 저장, 확대, 핀", async ({ page }) => {
  await page.goto("/map/");
  await page.getByRole("button", { name: /^부티크/ }).click();
  await page.getByRole("checkbox", { name: /0004/ }).check();
  await page.getByRole("button", { name: "확대" }).click();
  await expect(page.locator("svg[aria-label='실버니아 구역 개념도'] > g")).toHaveAttribute("transform", /scale\(1\.4\)/);
  await page.getByLabel("메모 내용").fill("상자");
  await page.getByRole("button", { name: "지도에 핀 찍기" }).click();
  await page.locator("svg[aria-label='실버니아 구역 개념도']").click({ position: { x: 90, y: 120 } });
  await expect(page.getByRole("button", { name: "상자 삭제" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /부티크, 완료 1\// })).toBeVisible();
  await expect(page.getByRole("button", { name: "상자 삭제" })).toBeVisible();
});

test("픽업 남은 시간이 서버 지역에 따라 바뀐다", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-22T10:00:00Z") });
  await page.goto("/banners/");
  const t = page.locator("#now").getByRole("timer").first();
  const asia = await t.textContent();
  await page.getByLabel("서버 지역").selectOption("america");
  await expect(t).not.toHaveText(asia!);
  await page.clock.setSystemTime(new Date("2027-01-06T00:00:00Z"));
  await page.clock.runFor(2000);
  await expect(page.locator("#archive")).toContainText("개미의 복수");
});

test("백업 내보내기와 복원", async ({ page }) => {
  await page.goto("/dashboard/");
  await page.getByRole("group", { name: "보유 캐릭터" }).getByRole("button", { name: "렉스" }).click();
  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "파일로 내보내기" }).click()]);
  const path = await dl.path();
  await page.getByRole("button", { name: "기록 초기화" }).click();
  await page.getByRole("button", { name: "모두 지우기" }).click();
  await expect(page.getByRole("group", { name: "보유 캐릭터" }).getByRole("button", { name: "렉스" })).toHaveAttribute("aria-pressed", "false");
  await page.getByLabel("백업 파일").setInputFiles(path);
  await expect(page.getByRole("group", { name: "보유 캐릭터" }).getByRole("button", { name: "렉스" })).toHaveAttribute("aria-pressed", "true");
});

test("모든 내부 링크가 열린다", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop");
  const seen = new Set<string>();
  const queue = ["/"];
  while (queue.length) {
    const batch = queue.splice(0, 20);
    const pages = await Promise.all(batch.map(async (u) => { const r = await request.get(u); expect(r.status(), u).toBe(200); return r.text(); }));
    for (const html of pages) for (const [, h] of html.matchAll(/<a[^>]+href="(\/[^"]*)"/g)) { const u = h!.replace(/&amp;/g, "&").split(/[?#]/)[0]!; if (!seen.has(u)) { seen.add(u); queue.push(u); } }
  }
  expect(seen.size).toBeGreaterThan(100);
});
