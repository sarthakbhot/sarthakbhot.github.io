import { expect, test } from "@playwright/test";

function trackErrors(page) {
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  return errors;
}

async function openFresh(page) {
  await page.goto("/cashout/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator("#dockBtn")).toHaveText("Next");
}

async function noHorizontalScroll(page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth > doc.clientWidth + 1 || document.body.scrollWidth > document.body.clientWidth + 1;
  });
  expect(overflow).toBe(false);
}

async function expectInputClearsDock(page, input) {
  await page.waitForTimeout(90);
  const inputBox = await input.boundingBox();
  const dockBox = await page.locator("#dock").boundingBox();
  expect(inputBox).not.toBeNull();
  expect(dockBox).not.toBeNull();
  expect(inputBox.y).toBeGreaterThanOrEqual(-1);
  expect(inputBox.y + inputBox.height).toBeLessThanOrEqual(dockBox.y + 1);
}

test("typing, steppers, extras, plan, reload, and reset", async ({ page }) => {
  const errors = trackErrors(page);
  await openFresh(page);

  const ids = ["b5", "c200", "c100", "c25", "c10", "c5"];
  for (const id of ids) {
    const input = page.locator(`[data-denom="${id}"] input`);
    await input.click();
    await input.fill("2");
    await expect(input).toHaveValue("2");
  }

  const sizes = await page.locator("input").evaluateAll((els) =>
    els.map((el) => Number.parseFloat(getComputedStyle(el).fontSize))
  );
  expect(sizes.length).toBeGreaterThan(0);
  for (const size of sizes) expect(size).toBeGreaterThanOrEqual(16);

  const touch = await page.locator('[data-step="1"]').first().evaluate((el) => getComputedStyle(el).touchAction);
  expect(touch).toBe("manipulation");

  const dockBefore = await page.locator("#dock").boundingBox();
  await page.locator('[data-denom="b5"] [data-step="1"]').click();
  await expect(page.locator('[data-denom="b5"] input')).toHaveValue("3");
  await page.locator('[data-denom="b5"] [data-step="-1"]').click();
  await expect(page.locator('[data-denom="b5"] input')).toHaveValue("2");
  await page.locator('[data-denom="c5"] input').fill("8");
  const dockAfter = await page.locator("#dock").boundingBox();
  expect(Math.abs(dockBefore.y - dockAfter.y)).toBeLessThan(1);
  expect(Math.abs(dockBefore.height - dockAfter.height)).toBeLessThan(1);

  await page.getByRole("button", { name: "+$50", exact: true }).click();
  await page.getByRole("button", { name: "+$25", exact: true }).click();
  await page.getByRole("button", { name: "+$10", exact: true }).click();
  await page.getByRole("button", { name: "+$5", exact: true }).click();
  await page.getByRole("button", { name: "+$2", exact: true }).click();
  await page.locator("#customExtra").fill("12.50");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.locator(".extra-row")).toHaveCount(6);
  await page.locator(".extra-row").first().getByRole("button", { name: /Remove/ }).click();
  await expect(page.locator(".extra-row")).toHaveCount(5);

  await expect(page.locator("#dock")).toBeInViewport();
  await noHorizontalScroll(page);

  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.locator("#screenPlan")).toBeVisible();
  await expect(page.locator("#screenCount")).toBeHidden();
  await expect(page.locator("#checkLine")).toContainText("counted");
  await expect(page.locator("#checkLine")).toContainText("extras");
  await expect(page.locator("#checkLine")).toContainText("removed");
  await expect(page.locator("#checkLine")).toContainText("loan");
  await expect(page.locator("#checkLine")).toContainText("$200.00");

  const alts = page.locator(".alt");
  expect(await alts.count()).toBeGreaterThan(0);
  await alts.first().click();
  await expect(page.locator("#checkLine")).toContainText("$200.00");

  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.locator("#screenCount")).toBeVisible();
  await expect(page.locator('[data-denom="c5"] input')).toHaveValue("8");
  await expect(page.locator('[data-denom="c200"] input')).toHaveValue("2");

  await page.getByRole("button", { name: "Low on $5" }).click();
  await page.getByRole("button", { name: "Low on $1" }).click();
  await expect(page.getByRole("button", { name: "Low on $5" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Low on $1" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Low on $2" })).toHaveAttribute("aria-pressed", "false");

  await page.reload();
  await expect(page.locator('[data-denom="c100"] input')).toHaveValue("2");
  await expect(page.locator('[data-denom="c25"] input')).toHaveValue("2");
  await expect(page.locator(".extra-row")).toHaveCount(5);
  await expect(page.getByRole("button", { name: "Low on $5" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Low on $1" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Roll settings" }).click();
  const nickel = page.locator('[data-roll="c5"]');
  await nickel.fill("10.00");
  await nickel.blur();
  await page.getByRole("button", { name: "Done" }).click();
  await page.reload();
  await page.getByRole("button", { name: "Roll settings" }).click();
  await expect(page.locator('[data-roll="c5"]')).toHaveValue("10.00");
  await page.getByRole("button", { name: "Defaults" }).click();
  await expect(page.locator('[data-roll="c5"]')).toHaveValue("2.00");
  await page.getByRole("button", { name: "Done" }).click();

  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator('[data-denom="b5"] input')).toHaveValue("2");
  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Clear count" }).click();
  await expect(page.locator('[data-denom="b5"] input')).toHaveValue("0");
  await expect(page.locator('[data-denom="c5"] input')).toHaveValue("0");
  await expect(page.locator(".extra-row")).toHaveCount(0);
  await expect(page.locator("#dockTotal")).toHaveText("$0.00");
  await expect(page.getByRole("button", { name: "Low on $5" })).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("button", { name: "Low on $1" })).toHaveAttribute("aria-pressed", "false");

  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test("short viewport keeps the bar visible and off the fields", async ({ page }) => {
  const errors = trackErrors(page);
  await openFresh(page);
  await page.setViewportSize({ width: 390, height: 380 });

  const css = await page.evaluate(() =>
    [...document.styleSheets]
      .flatMap((sheet) => {
        try {
          return [...sheet.cssRules].map((rule) => rule.cssText);
        } catch {
          return [];
        }
      })
      .join("\n")
  );
  expect(css).toContain("safe-area-inset-bottom");
  expect(css).toContain("100dvh");
  expect(css).toContain("touch-action: manipulation");

  for (const id of ["b5", "c200", "c100", "c25", "c10", "c5"]) {
    const input = page.locator(`[data-denom="${id}"] input`);
    await input.click();
    await input.fill(id === "c5" ? "4" : "1");
    await expectInputClearsDock(page, input);
  }

  const custom = page.locator("#customExtra");
  await custom.click();
  await custom.fill("5");
  await expectInputClearsDock(page, custom);

  const dock = await page.locator("#dock").boundingBox();
  const viewport = page.viewportSize();
  expect(dock.y).toBeGreaterThan(120);
  expect(dock.y + dock.height).toBeLessThanOrEqual(viewport.height + 1);
  await expect(page.locator("#dockBtn")).toBeInViewport();
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test("screenshots of low-on toggles and the prioritized plan", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "iphone-13", "capture one iPhone 13 pair");
  const errors = trackErrors(page);
  await openFresh(page);
  await page.locator('[data-denom="b5"] input').fill("20");
  await page.locator('[data-denom="c200"] input').fill("10");
  await page.locator('[data-denom="c100"] input').fill("10");
  await page.locator('[data-denom="c25"] input').fill("20");
  await page.locator('[data-denom="c10"] input').fill("20");
  await page.locator('[data-denom="c5"] input').fill("25");
  await page.getByRole("button", { name: "+$25", exact: true }).click();
  await page.getByRole("button", { name: "Low on $5" }).click();
  await page.getByRole("button", { name: "Low on $1" }).click();
  await page.getByRole("button", { name: "Low on 10¢" }).click();
  await expect(page.locator("#dockTotal")).toHaveText("$163.25");
  await expect(page.locator("#dockDelta")).toHaveText("Short $36.75");
  await page.waitForTimeout(120);
  await page.locator('[data-denom="c5"] input').blur();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "/opt/cursor/artifacts/cashout-count-low-iphone.png" });
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.locator("#prioritize")).toHaveText("Prioritizing: $5, $1, 10¢");
  await expect(page.locator("#planSteps")).toContainText("Low on $1, 10¢");
  await expect(page.locator("#checkLine")).toHaveText(
    "$138.25 counted + $25.00 extras − $0.25 removed + $37.00 loan = $200.00"
  );
  await page.screenshot({ path: "/opt/cursor/artifacts/cashout-plan-low-iphone.png" });
  await page.reload();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("button", { name: "Low on $5" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Low on $1" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Low on 10¢" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Low on $2" })).toHaveAttribute("aria-pressed", "false");
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});
