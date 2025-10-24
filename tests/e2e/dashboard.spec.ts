import { test, expect } from "@playwright/test";

test.describe("DocuPulse onboarding", () => {
  test("landing page highlights core workflow", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /manage every license/i
      })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /sign in/i })).toBeVisible();
  });
});
