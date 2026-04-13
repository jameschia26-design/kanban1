import { test, expect } from "@playwright/test";

test.describe("Kanban Board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000");
  });

  test("displays 5 columns with dummy data", async ({ page }) => {
    const columns = page.locator('[class*="column"]');
    await expect(columns).toHaveCount(5);

    await expect(page.getByText("Backlog")).toBeVisible();
    await expect(page.getByText("To Do")).toBeVisible();
    await expect(page.getByText("In Progress")).toBeVisible();
    await expect(page.getByText("Review")).toBeVisible();
    await expect(page.getByText("Done")).toBeVisible();
  });

  test("displays cards in columns", async ({ page }) => {
    await expect(page.getByText("Research competitors")).toBeVisible();
    await expect(page.getByText("Design system")).toBeVisible();
    await expect(page.getByText("Build auth flow")).toBeVisible();
  });

  test("can add a new card", async ({ page }) => {
    const backlogColumn = page.locator('[class*="column"]').first();
    await backlogColumn.getByRole("button", { name: "+ Add a card" }).click();

    const titleInput = backlogColumn.locator('input[placeholder="Card title"]');
    await titleInput.fill("New test card");

    await backlogColumn.getByRole("button", { name: "Add Card" }).click();

    await expect(page.getByText("New test card")).toBeVisible();
  });

  test("can delete a card", async ({ page }) => {
    // Get all delete buttons and click the one for "Design system"
    const deleteButtons = page.locator('button[aria-label="Delete card"]');
    const count = await deleteButtons.count();
    expect(count).toBeGreaterThan(0);

    // Find the delete button in the To Do column (which has "Design system" card)
    const todoColumn = page.locator('[class*="column"]').nth(1);
    const deleteBtn = todoColumn.locator('button[aria-label="Delete card"]');
    await deleteBtn.click({ force: true });

    await expect(page.getByText("Design system")).not.toBeVisible();
  });

  test("can rename a column", async ({ page }) => {
    const columnTitle = page.getByText("Backlog");
    await columnTitle.click();

    const input = page.locator('input[class*="titleInput"]');
    await input.fill("Updated Backlog");
    await input.press("Enter");

    await expect(page.getByText("Updated Backlog")).toBeVisible();
  });

  test("no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.waitForTimeout(1000);
    expect(errors).toHaveLength(0);
  });
});
