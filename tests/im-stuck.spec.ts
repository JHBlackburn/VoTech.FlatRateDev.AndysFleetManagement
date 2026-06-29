import { expect, test } from "@playwright/test";

test("guest can complete the happy-path rescue flow", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("hero-stuck-cta").click();
  await expect(page).toHaveURL(/\/im-stuck$/);
  await expect(page.getByRole("heading", { name: "Andy's gets you unstuck." })).toBeVisible();

  await page.getByRole("button", { name: /Use Southside Demo Location/i }).click();
  await expect(page.getByText("4681 Lenoir Ave S")).toBeVisible();
  await page.getByRole("button", { name: /Continue to Safety/i }).click();

  await page.getByRole("button", { name: /I'm roadside \/ need help fast/i }).click();
  await page.getByRole("button", { name: /Continue to Vehicle/i }).click();

  await expect(page.locator('input[value="Transit Cargo 250"]')).toBeVisible();
  await page.getByRole("button", { name: /Save Vehicle Details/i }).click();

  await page.getByRole("button", { name: /Skip Photos/i }).click();
  await page.getByRole("button", { name: /Continue as Guest/i }).click();

  await expect(page.getByRole("heading", { name: /Andy's ETA: 90 minutes/i })).toBeVisible();
  await page.getByRole("button", { name: /Continue to Concierge/i }).click();

  await page.getByRole("button", { name: /Select Hampton Inn Jacksonville South/i }).click();
  await page.getByRole("button", { name: /Choose Uber/i }).click();
  await page.getByRole("button", { name: /Add Enterprise rental/i }).first().click();
  await page.getByRole("button", { name: /Continue to Checkout/i }).click();

  await expect(page.locator('input[value="4111 1111 1111 1111"]')).toBeVisible();
  await page.getByRole("button", { name: /Continue to Andy's\+/i }).click();

  await page.getByRole("button", { name: /Send me a signup link/i }).click();
  await expect(page.getByRole("status")).toContainText("Email sent");
  await page.getByRole("button", { name: /Pay Demo Total/i }).click();

  await expect(page.getByRole("heading", { name: /Andy's has your truck location/i })).toBeVisible();
  await page.getByRole("link", { name: /Track My Rescue/i }).click();

  await expect(page).toHaveURL(/\/rescue\/RSC-1048$/);
  await expect(page.getByRole("heading", { name: "Rescue RSC-1048" })).toBeVisible();
  await expect(page.getByText("Truck Repair")).toBeVisible();
});
