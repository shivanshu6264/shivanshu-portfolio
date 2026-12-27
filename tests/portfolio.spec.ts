import { test, expect, type Download } from "@playwright/test";
import { readFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { projects, github, email, linkedin } from "../lib/projects";

async function checkDownload(download: Download) {
  expect(download.suggestedFilename()).toBe("ShivanshuAIResumeIMP.pdf");
  const actual = await readFile(await download.path());
  expect(actual.equals(await readFile("public/resume.pdf"))).toBe(true);
}

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (error) => {
    throw error;
  });
  await page.goto("/", { waitUntil: "networkidle" });
});
test("sticky navigation, skip link, theme, animation and downloads", async ({
  page,
  isMobile,
}) => {
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const theme = page.locator(".theme");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await theme.click();
  await page.getByRole("button", { name: /Pause background/ }).click();
  await expect(page.locator(".art canvas")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page.getByRole("button", { name: /Play background/ }).click();
  const download = page.waitForEvent("download");
  await page.getByText("Résumé", { exact: true }).click();
  await checkDownload(await download);
  await page.getByText("View projects", { exact: true }).click();
  await expect(page.locator(".heading").first()).toBeInViewport();
  for (const id of ["about", "skills", "contact", "home", "projects"]) {
    if (isMobile) await page.locator(".menu").click();
    await page.locator('nav a[href="/#' + id + '"]').click();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    await expect(page.locator("#" + id)).toBeInViewport();
  }
  await page.locator("footer a").click();
  await expect(page.locator("h1")).toBeInViewport();
  if (isMobile) {
    await page.locator(".menu").click();
    await page.keyboard.press("Escape");
    await expect(page.locator("nav")).toBeHidden();
  }
});
test("keyboard palette filters, dismisses, navigates and downloads", async ({
  page,
}) => {
  const search = page.getByRole("combobox");
  await page.keyboard.press("Control+k");
  await expect(search).toBeFocused();
  await search.fill("unmatched");
  await expect(
    page.getByRole("status").filter({ hasText: /No results/ }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".shortcut").click();
  await page.getByLabel("Close palette").click();
  await page.keyboard.press("Meta+k");
  await search.fill("resume");
  const download = page.waitForEvent("download");
  await page.keyboard.press("Enter");
  await checkDownload(await download);
  await page.locator(".shortcut").click();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/projects\/ragscope$/);
  await page.locator(".shortcut").click();
  await search.fill("Skills");
  await page.getByRole("option").click();
  await expect(page.locator("#skills h2")).toBeInViewport();
});
test("project detail routes, links, next and back actions", async ({
  page,
}) => {
  for (const [i, p] of projects.entries()) {
    await page.locator(".project").nth(i).click();
    await expect(page.locator("h1")).toContainText(p.name);
    await expect(page.locator("h1")).toBeInViewport();
    await expect(page.locator("a.btn")).toHaveAttribute(
      "href",
      github + "/" + p.repo,
    );
    await expect(page.locator(".architecture li")).toHaveCount(5);
    await page.getByText(/Next ·/).click();
    await expect(page.locator("h1")).toContainText(
      projects[(i + 1) % projects.length].name,
    );
    await page
      .getByText("All projects")
      .nth(i % 2)
      .click();
    await expect(page.locator("#projects h2")).toBeInViewport();
  }
  await page.locator(".mark").click();
  await expect(page.locator("h1")).toBeInViewport();
});
test("metadata, public assets, social targets and 404", async ({
  page,
  request,
}) => {
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/icon.svg",
    "/opengraph-image",
    "/resume.pdf",
  ]) {
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    if (path.endsWith(".pdf"))
      expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
  }
  for (const url of [github, linkedin, "mailto:" + email]) {
    await expect(page.locator('.social a[href="' + url + '"]')).toHaveCount(1);
    await expect(page.locator('#contact a[href="' + url + '"]')).toHaveCount(1);
  }
  for (const path of ["/nonexistent", "/projects/nonexistent"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await page.getByText("Back home").click();
    await expect(page.locator("#home")).toBeVisible();
  }
});
test("reduced motion, accessible content and contrast in both themes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator(".motion-toggle")).toBeHidden();
  await expect(page.locator(".art canvas")).toHaveCSS("animation-name", "none");
  for (const path of [
    "/",
    ...projects.map((p) => "/projects/" + p.slug),
    "/missing",
  ]) {
    await page.goto(path, { waitUntil: "networkidle" });
    for (let i = 0; i < 2; i++) {
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      ).toEqual([]);
      await page.locator(".theme").click();
    }
  }
});

test("wordmark stays clear of the controls on narrow screens", async ({
  page,
}) => {
  for (const width of [320, 390, 421, 851, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const mark = page.locator(".mark");
    await expect(mark).toContainText("Shivanshu Tiwari");
    const rect = await mark.boundingBox();
    const next = await page
      .locator("nav:visible, .controls")
      .first()
      .boundingBox();
    expect(rect!.x + rect!.width).toBeLessThan(next!.x);
    expect(rect!.height).toBeLessThan(50);
  }
});

test("theme uses a circular reveal originating at the button", async ({
  page,
}) => {
  const theme = page.locator(".theme");
  await page.evaluate(() => {
    document.addEventListener("animationstart", (e) => {
      if (e.animationName !== "theme-circle") return;
      const style = getComputedStyle(
        document.documentElement,
        "::view-transition-new(root)",
      );
      document.documentElement.dataset.testReveal = [
        style.animationDuration,
        style.animationTimingFunction,
        style.getPropertyValue("--reveal-origin"),
      ].join("|");
    });
  });
  const rect = await theme.boundingBox();
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-test-reveal",
    "0.6s|ease-in-out|" +
      (rect!.x + rect!.width / 2) +
      "px " +
      (rect!.y + rect!.height / 2) +
      "px",
  );
  await expect(page.locator("html")).not.toHaveClass(/theme-reveal/);
  await expect(theme.locator(".rays")).toHaveCSS("opacity", "0");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(theme.locator(".rays")).toHaveCSS("opacity", "1");
});

test("fallback fades and reduced motion switches immediately", async ({
  page,
}) => {
  await page.evaluate(() =>
    Object.defineProperty(document, "startViewTransition", {
      value: undefined,
    }),
  );
  const html = page.locator("html");
  await page.locator(".theme").click();
  await expect(html).toHaveClass(/theme-fade/);
  await expect(page.locator("body")).toHaveCSS(
    "transition-property",
    /background-color/,
  );
  await expect(html).not.toHaveClass(/theme-fade/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".theme").click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(html).not.toHaveClass(/theme-fade|theme-reveal/);
  await expect(page.locator(".theme .disc")).toHaveCSS(
    "transition-duration",
    "0s",
  );
});
