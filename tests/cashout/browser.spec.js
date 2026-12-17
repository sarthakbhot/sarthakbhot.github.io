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
  await expect(page.locator("#dockBtn")).toHaveText("See plan");
}

async function noHorizontalScroll(page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth > doc.clientWidth + 1 || document.body.scrollWidth > document.body.clientWidth + 1;
  });
  expect(overflow).toBe(false);
}

async function fillLoose(page, counts) {
  for (const [id, qty] of Object.entries(counts)) {
    const input = page.locator(`[data-denom="${id}"] [data-stepper="loose"] input`);
    await input.fill(String(qty));
    await input.blur();
  }
}

const EXAMPLE = { b5: 27, c200: 15, c100: 16, c25: 20, c10: 3, c5: 1 };

test("count, low badges, plan, roll override, big bills, and reset", async ({ page }, testInfo) => {
  const errors = trackErrors(page);
  await openFresh(page);
  await page.setViewportSize({ width: 390, height: 844 });

  const sizes = await page.locator("input").evaluateAll((els) =>
    els.map((el) => Number.parseFloat(getComputedStyle(el).fontSize))
  );
  expect(sizes.length).toBeGreaterThan(0);
  for (const size of sizes) expect(size).toBeGreaterThanOrEqual(16);

  const touch = await page.locator('[data-step="1"]').first().evaluate((el) => getComputedStyle(el).touchAction);
  expect(touch).toBe("manipulation");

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

  await expect(page.locator('[data-denom="b5"] [data-stepper="roll"]')).toHaveCount(0);
  await expect(page.locator('[data-low-badge="c5"]')).toBeVisible();
  await expect(page.locator('[data-low-badge="c200"]')).toBeVisible();

  await page.locator('[data-denom="c5"] [data-stepper="roll"] [data-step="1"]').click();
  await expect(page.locator('[data-denom="c5"] [data-stepper="roll"] input')).toHaveValue("1");
  await expect(page.locator('[data-low-badge="c5"]')).toBeHidden();
  await expect(page.locator('[data-line="c5"]')).toHaveText("$2.00");
  await expect(page.locator("#dockTotal")).toHaveText("$2.00");

  await page.locator('[data-denom="c5"] [data-stepper="loose"] [data-step="1"]').click();
  await expect(page.locator('[data-denom="c5"] [data-stepper="loose"] input')).toHaveValue("1");
  await page.locator('[data-denom="c5"] [data-stepper="loose"] [data-step="-1"]').click();
  await expect(page.locator('[data-denom="c5"] [data-stepper="loose"] input')).toHaveValue("0");

  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator('[data-denom="c5"] [data-stepper="roll"] input')).toHaveValue("1");
  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Clear count" }).click();
  await expect(page.locator("#dockTotal")).toHaveText("$0.00");
  await expect(page.locator("#dockDelta")).toHaveText("Short $200.00");
  await expect(page.locator('[data-low-badge="c5"]')).toBeVisible();

  await fillLoose(page, EXAMPLE);
  await expect(page.locator("#dockTotal")).toHaveText("$186.35");
  await expect(page.locator("#dockDelta")).toHaveText("Short $13.65");
  await expect(page.locator('[data-line="c5"]')).toHaveText("$0.05");
  await expect(page.locator('[data-line="c10"]')).toHaveText("$0.30");
  await expect(page.locator('[data-line="c200"]')).toHaveText("$30.00");
  await expect(page.locator('[data-low-badge="c5"]')).toBeVisible();
  await expect(page.locator('[data-low-badge="c10"]')).toBeVisible();
  await expect(page.locator('[data-low-badge="c25"]')).toBeHidden();
  await expect(page.locator('[data-low-badge="c100"]')).toBeHidden();
  await expect(page.locator('[data-low-badge="c200"]')).toBeHidden();
  await noHorizontalScroll(page);

  if (testInfo.project.name === "iphone-13") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: "/opt/cursor/artifacts/cashout-count-iphone.png", fullPage: true });
  }

  await page.getByRole("button", { name: "See plan" }).click();
  await expect(page.locator("#screenPlan")).toBeVisible();
  await expect(page.locator("#screenCount")).toBeHidden();
  await expect(page.locator("#stepDrop")).toContainText("1 × $2 coin");
  await expect(page.locator("#stepDrop")).toContainText("1 × $1 coin");
  await expect(page.locator("#stepDrop")).toContainText("1 × 25¢ coin");
  await expect(page.locator("#stepDrop")).toContainText("1 × 10¢ coin");
  await expect(page.locator("#stepDrop")).toContainText("$3.35");
  await expect(page.locator('[data-loan="c5"] .loan-qty')).toHaveText("1");
  await expect(page.locator('[data-loan="c10"] .loan-qty')).toHaveText("1");
  await expect(page.locator('[data-loan="c25"] .loan-qty')).toHaveText("0");
  await expect(page.locator('[data-loan="c100"] .loan-qty')).toHaveText("0");
  await expect(page.locator('[data-loan="c200"] .loan-qty')).toHaveText("0");
  await expect(page.locator('[data-loan="c5"] [data-loan-toggle]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-loan="c200"] [data-loan-toggle]')).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("[data-loan] [data-step]")).toHaveCount(0);
  await expect(page.locator('[data-loan="c5"] .badge')).toHaveText("Low");
  await expect(page.locator('[data-loan="c10"] .badge')).toHaveText("Low");
  await expect(page.locator("#stepLoan")).toContainText("2 × $5 bills");
  await expect(page.locator("#stepLoan")).toContainText("$17.00");
  await expect(page.locator("#checkLine")).toHaveText(
    "Till $186.35 − Drop $3.35 + Loan $17.00 = $200.00 ✓"
  );
  await expect(page.locator("#bigBills")).not.toHaveAttribute("open");
  await noHorizontalScroll(page);

  if (testInfo.project.name === "iphone-13") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: "/opt/cursor/artifacts/cashout-plan-iphone.png", fullPage: true });
  }

  await page.locator('[data-loan="c200"] [data-loan-toggle]').click();
  await expect(page.locator('[data-loan="c200"] .loan-qty')).toHaveText("1");
  await expect(page.locator('[data-loan="c200"] [data-loan-toggle]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#checkLine")).toHaveText(
    "Till $186.35 − Drop $43.35 + Loan $57.00 = $200.00 ✓"
  );
  await page.locator('[data-loan="c200"] [data-auto]').click();
  await expect(page.locator('[data-loan="c200"] .loan-qty')).toHaveText("0");
  await expect(page.locator("#checkLine")).toHaveText(
    "Till $186.35 − Drop $3.35 + Loan $17.00 = $200.00 ✓"
  );

  await page.locator("#bigBills summary").click();
  await expect(page.locator("#bigBills")).toHaveAttribute("open", "");
  await page.locator('[data-big="b20"] [data-step="1"]').click();
  await expect(page.locator('[data-big="b20"] input')).toHaveValue("1");
  await expect(page.locator("#floatDrop")).toHaveText("$3.35");
  await expect(page.locator("#bigDrop")).toHaveText("$20.00");
  await expect(page.locator("#grandDrop")).toHaveText("$23.35");
  await expect(page.locator("#checkLine")).toContainText("$200.00 ✓");
  await noHorizontalScroll(page);

  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.locator("#screenCount")).toBeVisible();
  await expect(page.locator('[data-denom="c10"] [data-stepper="loose"] input')).toHaveValue("3");
  await page.reload();
  await expect(page.locator("#screenCount")).toBeVisible();
  await expect(page.locator("#dockTotal")).toHaveText("$186.35");
  await expect(page.locator('[data-big="b20"] input')).toHaveValue("1");
  await page.getByRole("button", { name: "Reset" }).click();
  await page.getByRole("button", { name: "Clear count" }).click();
  await expect(page.locator("#dockTotal")).toHaveText("$0.00");
  await expect(page.locator('[data-denom="b5"] [data-stepper="loose"] input')).toHaveValue("0");
  await expect(page.locator("#screenCount")).toBeVisible();

  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test("short viewport keeps the dock off the focused field", async ({ page }) => {
  const errors = trackErrors(page);
  await openFresh(page);
  await page.setViewportSize({ width: 390, height: 700 });

  for (const id of ["b5", "c200", "c100", "c25", "c10", "c5"]) {
    const input = page.locator(`[data-denom="${id}"] [data-stepper="loose"] input`);
    await input.focus();
    await page.waitForTimeout(150);
    const inputBox = await input.boundingBox();
    const dockBox = await page.locator("#dock").boundingBox();
    expect(inputBox.y).toBeGreaterThanOrEqual(-1);
    expect(inputBox.y + inputBox.height).toBeLessThanOrEqual(dockBox.y + 1);
  }

  const dock = await page.locator("#dock").boundingBox();
  const viewport = page.viewportSize();
  expect(dock.y + dock.height).toBeLessThanOrEqual(viewport.height + 1);
  await expect(page.locator("#dockBtn")).toBeInViewport();
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});
