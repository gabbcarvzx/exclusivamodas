import { expect, test } from "@playwright/test";

test("premium showroom routes render and key actions work", async ({ page }) => {
  const consoleErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });

  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Moda feminina que valoriza sua essência.",
    })
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Ver Catálogo" }).first()
  ).toBeVisible();
  await expect(page.locator("[data-nextjs-dialog]")).toHaveCount(0);

  await page.goto("/catalogo");
  await page.getByRole("button", { name: "Vestidos" }).click();
  await expect(page.getByText("Vestido Midi Aurora")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Tenho Interesse" }).first()
  ).toHaveAttribute("href", /wa\.me\/\?text=Ol%C3%A1/);
  await expect(page.locator("[data-nextjs-dialog]")).toHaveCount(0);

  if (test.info().project.name === "mobile") {
    await page.goto("/");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await expect(
      page.getByRole("banner").getByRole("link", {
        name: "Catálogo",
        exact: true,
      })
    ).toBeVisible();
  }

  expect(consoleErrors).toEqual([]);
});
