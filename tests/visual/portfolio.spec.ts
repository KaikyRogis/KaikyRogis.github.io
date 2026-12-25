import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PROJECT_SLUGS = ["ominisafety", "finance-os", "sintegrapro", "omnichat"];

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 430, height: 932 },
  { width: 820, height: 1180 },
  { width: 1100, height: 700 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];

for (const viewport of VIEWPORTS) {
  test(`fits ${viewport.width}x${viewport.height} without sideways scroll`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Kaiky Rogis/i }),
    ).toBeVisible();

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("stacked panels never crop their own content", async ({ page }) => {
  const sizes = [
    { width: 1000, height: 740 },
    { width: 1366, height: 740 },
    { width: 1920, height: 1080 },
  ];
  for (const size of sizes) {
    await page.setViewportSize(size);
    await page.goto("/");
    for (const slug of PROJECT_SLUGS) {
      const hidden = await page.locator(`#${slug}`).evaluate((panel) => {
        const button = panel.querySelector("button")!.getBoundingClientRect();
        return button.bottom - panel.getBoundingClientRect().bottom;
      });
      expect(hidden).toBeLessThanOrEqual(0);
    }
  }
});

test("keyboard focus uncovers a stacked project panel", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const button = page.locator("#finance-os button");
  await page.locator("#omnichat button").focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(button).toBeFocused();
  const isUncovered = await button.evaluate((element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    const top = document.elementFromPoint(x + width / 2, y + height / 2);
    return element.contains(top);
  });
  expect(isUncovered).toBe(true);
});

test("sketch button works on phones and on desktop", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Ver o rascunho" }).click();
    await expect(
      page.getByRole("button", { name: "Voltar a colorir" }),
    ).toHaveAttribute("aria-pressed", "true");
  }
});

test("project dialog opens, closes with Escape and returns focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.locator("#ominisafety button");
  await trigger.click();
  await expect(page.getByRole("dialog", { name: "OminiSafety" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("mobile menu navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.locator("#site-menu")).toBeHidden();
  await expect(page.locator("#contact h2")).toBeInViewport();
});

test("skill level button dims the other skills", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Em evolução" }).click();
  await expect(page.locator(".skills__groups [data-dimmed=false]")).toHaveCount(
    2,
  );
});

test("English page has no Portuguese interface text", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("main")).not.toContainText(
    /Projetos|Competências|Trajetória|Mensagem|Meu papel|Uso frequente/,
  );
});

for (const path of ["/", "/en/"]) {
  test(`axe finds no serious problems in ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    const serious = violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    );
    expect(serious).toEqual([]);
  });
}
