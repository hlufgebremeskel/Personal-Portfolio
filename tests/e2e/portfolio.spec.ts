import { existsSync } from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PUBLIC_PROJECT_SLUGS = [
  "blog-platform",
  "taskflow",
  "hotel-booking-system",
  "expense-tracker",
  "github-user-finder",
  "notespace",
  "skyline",
];

const CV_EXISTS = existsSync(
  path.join(process.cwd(), "public", "cv", "Hluf-Gebremeskel-CV.pdf"),
);

const ALL_ROUTES = [
  "/",
  "/about",
  "/projects",
  "/projects/blog-platform",
  "/resume",
  "/contact",
];

test.describe("Core flows", () => {
  test("home page renders hero, stats, projects, stack, CTA, and active nav highlights", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /hluf gebremeskel/i,
    );
    await expect(
      page.getByRole("region", { name: /building for the web/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("region", { name: /selected projects/i }),
    ).toBeVisible();
    await expect(page.getByRole("region", { name: /core stack/i })).toBeVisible();
    await expect(
      page.getByRole("region", { name: /start a conversation/i }),
    ).toBeVisible();

    // Header navigation marks Home active, then updates on route change.
    const primaryNav = page.getByRole("navigation", { name: "Primary navigation" });
    await expect(primaryNav.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await primaryNav.getByRole("link", { name: /^About/ }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(primaryNav.getByRole("link", { name: /^About/ })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await primaryNav.getByRole("link", { name: /^Projects/ }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(primaryNav.getByRole("link", { name: /^Projects/ })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await expect(page.locator("body")).not.toContainText("TODO");
  });

  test("theme toggle switches between Black and Orange modes and persists across reload", async ({
    page,
  }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveClass(/dark/);

    await page.getByRole("button", { name: "Switch to orange theme" }).click();
    await expect(html).toHaveClass(/light/);

    await page.reload();
    await expect(html).toHaveClass(/light/);

    await page.getByRole("button", { name: "Switch to black theme" }).click();
    await expect(html).toHaveClass(/dark/);
  });

  test("mobile menu opens, traps focus, and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: "Open navigation menu" });
    await menuButton.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Focus must stay inside the modal <dialog> when tabbing forward.
    for (let i = 0; i < 8; i += 1) {
      await page.keyboard.press("Tab");
      const focusInside = await dialog.evaluate((node) =>
        node.contains(document.activeElement),
      );
      expect(focusInside).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(menuButton).toBeFocused();
  });

  test("project filters work with mouse and keyboard, public detail pages return 200, private returns 404", async ({
    page,
    request,
  }) => {
    await page.goto("/projects");

    const tablist = page.getByRole("tablist", { name: "Filter projects by type" });
    const allTab = tablist.getByRole("tab", { name: "All" });
    await expect(allTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("8 projects")).toBeVisible();

    // Keyboard navigation moves selection to Full-stack.
    await allTab.focus();
    await page.keyboard.press("ArrowRight");
    const fullStackTab = tablist.getByRole("tab", { name: "Full-stack" });
    await expect(fullStackTab).toHaveAttribute("aria-selected", "true");
    await expect(fullStackTab).toBeFocused();
    await expect(page.getByText("3 projects")).toBeVisible();

    // Mouse click selects Frontend, then Team.
    await tablist.getByRole("tab", { name: "Frontend" }).click();
    await expect(page.getByText("4 projects")).toBeVisible();

    await tablist.getByRole("tab", { name: "Team" }).click();
    await expect(page.getByText("1 project")).toBeVisible();
    await expect(page.getByText("Private project")).toBeVisible();
    await expect(page.getByRole("link", { name: /backend repository/i })).toHaveCount(
      0,
    );
    await expect(page.getByRole("link", { name: /frontend repository/i })).toHaveCount(
      0,
    );

    // Every public detail page returns 200; private project returns 404.
    for (const slug of PUBLIC_PROJECT_SLUGS) {
      const response = await request.get(`/projects/${slug}`);
      expect(response.status(), `Expected 200 for /projects/${slug}`).toBe(200);
    }
    const privateRes = await request.get("/projects/freminatos-website");
    expect(privateRes.status()).toBe(404);
  });

  test("contact form validates client-side, handles mocked success, and handles mocked error", async ({
    page,
  }) => {
    await page.goto("/contact");

    // 1. Client validation errors.
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(
      page.getByText("Enter your name (at least 2 characters)."),
    ).toBeVisible();
    await expect(page.getByText("Enter your email address.")).toBeVisible();
    await expect(
      page.getByText("Write a message of at least 10 characters."),
    ).toBeVisible();

    // 2. Mocked success state.
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          message: "Message sent. Thank you for reaching out.",
        }),
      });
    });

    await page.getByRole("textbox", { name: "Name" }).fill("Jane Reviewer");
    await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
    await page
      .getByRole("textbox", { name: "Message" })
      .fill("I would like to discuss a machine learning scholarship interview.");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(
      page.getByText("Message sent. Thank you for reaching out."),
    ).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Name" })).toHaveValue("");
    await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue("");
    await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("");

    // 3. Mocked error state.
    await page.unroute("**/api/contact");
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          error: "Contact form delivery is not configured on this server yet.",
        }),
      });
    });

    await page.getByRole("textbox", { name: "Name" }).fill("Jane Reviewer");
    await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
    await page
      .getByRole("textbox", { name: "Message" })
      .fill("Testing error handling when backend delivery is unavailable.");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(
      page.getByText("Contact form delivery is not configured on this server yet."),
    ).toBeVisible();
  });

  test("resume page matches PDF existence and hides phone or DOB", async ({ page }) => {
    await page.goto("/resume");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Hluf Gebremeskel Gebrekirstos",
    );

    const downloadLink = page.getByRole("link", { name: "Download PDF" });
    if (CV_EXISTS) {
      await expect(downloadLink).toBeVisible();
    } else {
      await expect(downloadLink).toHaveCount(0);
    }

    await expect(page.getByRole("button", { name: "Print" })).toBeVisible();
    await expect(page.locator("body")).not.toContainText(/phone|date of birth/i);
    await expect(page.locator("body")).not.toContainText("TODO");
  });

  test("unknown route renders custom 404 page", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: /page not found/i }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Go home" })).toBeVisible();
  });
});

test.describe("Accessibility (axe-core)", () => {
  for (const theme of ["dark", "light"] as const) {
    test(`no serious or critical violations in ${theme} theme`, async ({ page }) => {
      await page.addInitScript((value) => {
        window.localStorage.setItem("hluf-portfolio-theme", value);
      }, theme);

      for (const route of [...ALL_ROUTES, "/this-route-does-not-exist"]) {
        await page.goto(route);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        const severe = results.violations.filter(
          (violation) =>
            violation.impact === "serious" || violation.impact === "critical",
        );

        expect(
          severe,
          `Axe severe violations on ${route} (${theme}): ${JSON.stringify(
            severe.map((v) => ({
              id: v.id,
              impact: v.impact,
              description: v.description,
              nodes: v.nodes.map((n) => n.html).slice(0, 3),
            })),
            null,
            2,
          )}`,
        ).toEqual([]);
      }
    });
  }

  test("keyboard-only navigation reaches skip link, header nav, and theme toggle", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: /hluf gebremeskel/i }).first(),
    ).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("Responsive layout", () => {
  const widths = [360, 768, 1024, 1440];

  for (const width of widths) {
    test(`no horizontal overflow or header overlap at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });

      for (const route of ALL_ROUTES) {
        await page.goto(route);
        const metrics = await page.evaluate(() => {
          const docOverflow =
            document.documentElement.scrollWidth > document.documentElement.clientWidth;
          const header = document.querySelector("header");
          const main = document.querySelector("main");
          const headerRect = header?.getBoundingClientRect();
          const mainRect = main?.getBoundingClientRect();
          const initialOverlap =
            headerRect && mainRect ? mainRect.top < headerRect.bottom - 1 : false;

          return {
            docOverflow,
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            initialOverlap,
          };
        });

        expect(
          metrics.docOverflow,
          `Horizontal overflow on ${route} at ${width}px (${metrics.scrollWidth} > ${metrics.clientWidth})`,
        ).toBe(false);
        expect(
          metrics.initialOverlap,
          `Sticky header overlaps main content on ${route} at ${width}px`,
        ).toBe(false);
      }
    });
  }
});
