import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";
test("catalog, saved items and deep links", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("article")).toHaveCount(8);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Audio" }).click();
  await expect(page.locator("article")).toHaveCount(1);
  await page.getByRole("button", { name: /Save MZ/ }).click();
  await page.getByLabel("Saved items").click();
  await page.reload();
  await page.getByRole("link", { name: /MZ/ }).click();
  await page.reload();
  await expect(page.getByRole("heading", { name: /MZ/ })).toBeVisible();
});
test("customer order persists and admin fulfils it", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Add Apple iPhone 16 to bag").click();
  await page.getByText("Bag (1)").click();
  await page.getByLabel("Increase Apple").click();
  await page.getByText("Sign in to checkout").click();
  await page.getByText("Try as customer").click();
  await page.getByRole("link", { name: "Checkout" }).click();
  await page.getByText("Place demo order").click();
  await expect(page.getByText(/Awaiting payment/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/2 × Apple/)).toBeVisible();
  await page.getByText("Profile", { exact: true }).click();
  await page.getByText("Sign out").click();
  await page.getByRole("link", { name: "Sign in" }).click();
  await page.getByText("Try as admin").click();
  await page.getByText("Mark paid").click();
  await page.getByText("Mark delivered").click();
  await expect(page.getByText(/Delivered/)).toBeVisible();
});
test("invalid login, registration, review and restricted route", async ({
  page,
}) => {
  await page.goto("/admin/dashboard");
  await page.getByLabel("Email").fill("reader@example.test");
  await page.getByLabel("Password").fill("invalid");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert")).toContainText("Incorrect");
  await page.getByText("Create account").click();
  await page.getByLabel("Name", { exact: true }).fill("Reader");
  await page.getByLabel("Email").fill("reader@example.test");
  await page.getByLabel("Password").fill("fictional");
  await page.getByText("Register", { exact: true }).click();
  await page.getByText("Explore phone").click();
  await page.getByLabel("Review").fill("Excellent phone");
  await page.getByText("Post review").click();
  await expect(page.getByText(/Excellent phone/)).toBeVisible();
  await page.goto("/admin/dashboard");
  await expect(page.getByText("My profile")).toBeVisible();
});

test("admin can create, edit and delete a product", async ({ page }) => {
  await page.goto("/login");
  await page.getByText("Try as admin").click();
  await page.getByText("New product").click();
  await page.getByLabel("Product name").fill("Studio phone");
  await page.getByLabel("Description").fill("Test edition");
  await page.getByLabel("Price").fill("42.50");
  await page.getByLabel("Stock").fill("3");
  await page.getByLabel("Image").setInputFiles("public/phone2.webp");
  await page.getByText("Save product").click();
  const row = page.locator(".panel").filter({ hasText: "Studio phone" });
  await row.getByText("Edit").click();
  await page.getByLabel("Stock").fill("7");
  await page.getByText("Save product").click();
  await expect(row).toContainText("7 in stock");
  await page.reload();
  page.once("dialog", (dialog) => dialog.accept());
  await row.getByText("Delete").click();
  await expect(row).toHaveCount(0);
});
test("storefront accessibility and keyboard navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Shop tech/ })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(
    scan.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  ).toEqual([]);
});
