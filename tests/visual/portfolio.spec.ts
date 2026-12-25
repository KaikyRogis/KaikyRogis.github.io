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

for (const viewport of [
  { width: 390, height: 700 },
  { width: 1280, height: 620 },
  { width: 1636, height: 870 },
]) {
  test(`projects pin before the next one rises at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.waitForFunction(() =>
      [...document.querySelectorAll<HTMLElement>(".project")].every((panel) =>
        panel.style.getPropertyValue("--content-height"),
      ),
    );

    // Rola a seção como uma pessoa e anota em que trechos cada botão está livre
    const report = await page.evaluate(async (slugs) => {
      document.documentElement.style.scrollBehavior = "auto";
      const section = document.querySelector<HTMLElement>(".projects")!;
      const start = section.getBoundingClientRect().top + window.scrollY;
      const step = 20;
      const pinned = slugs.map(() => 0);
      const covered = slugs.map(() => false);
      for (let y = 0; y < section.offsetHeight; y += step) {
        window.scrollTo(0, start + y);
        await new Promise(requestAnimationFrame);
        slugs.forEach((slug, index) => {
          const panel = document.getElementById(slug)!;
          const next = document.getElementById(slugs[index + 1] ?? "");
          const box = panel.querySelector("button")!.getBoundingClientRect();
          const nextTop = next?.getBoundingClientRect().top ?? Infinity;
          const isWhole = box.top >= 72 && box.bottom <= window.innerHeight;
          if (isWhole && nextTop >= window.innerHeight) pinned[index] += step;
          if (nextTop <= 1) covered[index] = true;
        });
      }
      return { pinned, covered };
    }, PROJECT_SLUGS);

    // O último projeto não tem outro por cima dele
    for (const index of [0, 1, 2]) {
      expect(report.pinned[index]).toBeGreaterThan(viewport.height * 0.25);
      expect(report.covered[index]).toBe(true);
    }
  });
}

test("keyboard focus uncovers a project already covered", async ({ page }) => {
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
  // Para onde o painel trava: o Playwright centralizaria o botão e passaria do ponto
  await page
    .locator("#ominisafety")
    .evaluate((panel) => panel.scrollIntoView({ behavior: "instant" }));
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
    3,
  );
});

test("English page has no Portuguese interface text", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("main")).not.toContainText(
    /Projetos|Competências|Trajetória|Mensagem|Meu papel|Uso Frequente/,
  );
});

for (const path of ["/", "/en/"]) {
  test(`axe finds no serious problems in ${path}`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    const serious = violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    );
    expect(serious).toEqual([]);
  });
}

test("stickers stay on the board when the browser bars resize the page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 411, height: 855 });
  await page.goto("/");
  const dog = page.locator(".sticker--dog");
  await dog.scrollIntoViewIfNeeded();
  const box = (await dog.boundingBox())!;
  await page.mouse.move(box.x + 60, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + 90, box.y + 100, { steps: 6 });
  await page.mouse.up();

  for (const height of [727, 855, 727]) {
    await page.mouse.wheel(0, height === 855 ? 300 : -300);
    await page.setViewportSize({ width: 411, height });
    await page.waitForTimeout(400);
  }

  // A folga cobre os cantos do adesivo inclinado
  const distanceAboveBoard = await dog.evaluate(
    (element) =>
      element.parentElement!.getBoundingClientRect().top -
      element.getBoundingClientRect().top,
  );
  expect(distanceAboveBoard).toBeLessThanOrEqual(20);
});

test("opening sentence stays below the portrait when the browser shrinks text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 411, height: 790 });
  await page.goto("/");
  await page.addStyleTag({
    content: ".hero__word { font-size: 110px !important; }",
  });
  const gap = await page.evaluate(async () => {
    const figure = document.querySelector(".hero__figure")!;
    // A animação de entrada tira o desenho do lugar enquanto roda
    await Promise.all(figure.getAnimations().map(({ finished }) => finished));
    const lead = document.querySelector(".hero__lead")!;
    return (
      lead.getBoundingClientRect().top - figure.getBoundingClientRect().bottom
    );
  });
  expect(gap).toBeGreaterThan(0);
});

test("a pinned project keeps its title and button when the bars come back", async ({
  page,
}) => {
  await page.setViewportSize({ width: 411, height: 727 });
  await page.goto("/");
  const styles = await page.evaluate(() =>
    [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .map((rule) => rule.cssText)
      .filter((text) => text.includes(".project"))
      .join(),
  );
  // dvh muda durante a rolagem e tiraria o painel do lugar
  expect(styles).not.toContain("dvh");

  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    const section = document.querySelector(".projects")!;
    window.scrollTo(
      0,
      section.getBoundingClientRect().top + window.scrollY + 60,
    );
  });
  const title = await page.locator("#ominisafety h3").boundingBox();
  const button = await page.locator("#ominisafety button").boundingBox();
  expect(title!.y).toBeGreaterThanOrEqual(72);
  expect(button!.y + button!.height).toBeLessThanOrEqual(727);
});
