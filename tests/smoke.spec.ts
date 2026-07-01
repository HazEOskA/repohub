import { test, expect } from "@playwright/test";

test("home page (Control Desk) loads", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Control Desk" })
  ).toBeVisible();
  await expect(page.getByText("Traffic-Light Summary")).toBeVisible();
});

test("repositories page loads and lists repos", async ({ page }) => {
  await page.goto("/repositories");
  await expect(
    page.getByRole("heading", { name: "Repositories", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Workflow Control Plane" }).first()
  ).toBeVisible();
});

test("repo detail page loads with evidence score", async ({ page }) => {
  await page.goto("/repositories/workflow-control-plane");
  await expect(
    page.getByRole("heading", { name: "Workflow Control Plane" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Evidence / Proof Score" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Decision Log" })
  ).toBeVisible();
});

test("import page loads with mock label", async ({ page }) => {
  await page.goto("/import");
  await expect(
    page.getByRole("heading", { name: "Import Center" })
  ).toBeVisible();
  await expect(page.getByText("MOCK / READ-ONLY FUTURE")).toBeVisible();
});

test("settings page loads with safety rules", async ({ page }) => {
  await page.goto("/settings");
  await expect(
    page.getByRole("heading", { name: "Settings / Safety" })
  ).toBeVisible();
  await expect(page.getByText("Hard Rules (v0.1)")).toBeVisible();
});
