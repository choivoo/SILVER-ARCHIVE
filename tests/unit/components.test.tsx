import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CharacterBrowser } from "@/features/characters/browser";
import { DamageCalculator } from "@/features/tools/damage";
import { GachaCalculator } from "@/features/tools/gacha";
import { TeamBuilder } from "@/features/teams/builder";
import { TierBrowser } from "@/features/tier-browser";
import { characters } from "@/data/characters";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
describe("컴포넌트", () => {
  it("캐릭터 필터와 빈 결과", async () => {
    const u = userEvent.setup(); render(<CharacterBrowser />);
    expect(screen.getAllByRole("listitem")).toHaveLength(characters.length);
    await u.click(screen.getByRole("button", { name: "전격" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(characters.filter((c) => c.attribute === "fulmen").length);
    await u.type(screen.getByLabelText("이름 검색"), "zzz");
    expect(screen.getByText(/조건에 맞는 캐릭터가 없습니다/)).toBeTruthy();
    await u.click(screen.getByRole("button", { name: /지우기/ }));
    expect(screen.getAllByRole("listitem")).toHaveLength(characters.length);
  });
  it("뽑기 계산기: 확정, 범위 오류, 미공개 확률", async () => {
    const u = userEvent.setup(); render(<GachaCalculator />);
    const draws = screen.getByLabelText(/이번에 할 뽑기/);
    await u.clear(draws); await u.type(draws, "100");
    expect(screen.getByTestId("gacha-probability").textContent).toMatch(/^100/);
    await u.clear(draws); await u.type(draws, "99");
    expect(screen.getByTestId("gacha-probability").textContent).toMatch(/^98\.9%/);
    await u.clear(draws); await u.type(draws, "0");
    expect(screen.getByTestId("gacha-probability").textContent).toMatch(/^0/);
    await u.clear(draws); await u.type(draws, "99999");
    expect(draws.getAttribute("aria-invalid")).toBe("true");
    await u.selectOptions(screen.getByLabelText("뽑기 종류"), "beginner");
    expect(screen.queryByTestId("gacha-probability")).toBeNull();
  });
  it("파티 빌더: 고른 캐릭터는 다른 칸에 없다", async () => {
    const u = userEvent.setup(); render(<TeamBuilder />);
    await u.selectOptions(screen.getByLabelText("1번 자리"), "rex");
    expect(within(screen.getByLabelText("2번 자리")).queryByText(/^렉스/)).toBeNull();
    expect(screen.getByText("생존")).toBeTruthy();
  });
  it("티어표: 자료 없는 분류를 숨기지 않고 설명한다", async () => {
    const u = userEvent.setup(); render(<TierBrowser />);
    await u.click(screen.getByRole("button", { name: /탐험/ }));
    expect(screen.getByText(/근거가 부족해/)).toBeTruthy();
  });
  it("피해량: 세팅 비교", async () => {
    const u = userEvent.setup(); render(<DamageCalculator />);
    const before = screen.getByTestId("dpr").textContent;
    const atk = screen.getByLabelText("기초 공격력"); await u.clear(atk); await u.type(atk, "2000");
    expect(screen.getByTestId("dpr").textContent).not.toBe(before);
    await u.click(screen.getByRole("button", { name: "비교할 세팅 추가" }));
    expect(screen.getByRole("group", { name: "세팅 B" })).toBeTruthy();
  });
});
