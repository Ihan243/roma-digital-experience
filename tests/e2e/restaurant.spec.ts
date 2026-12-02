import { test, expect } from "@playwright/test";
test("Inicio, navegación, búsqueda y categorías", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Aromas y sabores",
  );
  if (info.project.name === "mobile") {
    await page
      .getByRole("button", { name: "Abrir menú de navegación" })
      .click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: "Menú", exact: true })
      .click();
  } else {
    await page
      .locator("header nav")
      .getByRole("link", { name: "Menú", exact: true })
      .click();
  }
  const search = page.getByRole("searchbox");
  await search.fill("camaron");
  await expect(page.locator(".menu-row").first()).toBeVisible();
  await search.fill("xyzsinresultado");
  await expect(page.getByText("No encontramos ese antojo.")).toBeVisible();
  await page.getByRole("button", { name: "Limpiar búsqueda" }).click();
  await page
    .locator(".cat-nav")
    .getByRole("link", { name: "Pizzas", exact: true })
    .click();
  await expect(page).toHaveURL(/menu\/pizzas/);
  await search.fill("clasica");
  await expect(page.locator(".menu-row")).toHaveCount(1);
  await page.locator(".menu-row").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Clásica");
});
test("Tamaños, personalización, persistencia, edición y consulta", async ({
  page,
}) => {
  await page.goto("/producto/pizzas-griega");
  await expect(page.getByRole("button", { name: /^Mini/ })).toHaveCount(0);
  await page.goto("/producto/pizzas-clasica");
  await page.getByRole("button", { name: /^Grande/ }).click();
  await page.getByRole("button", { name: "Piña", exact: true }).click();
  await expect(page.locator(".spread strong")).toContainText("$269");
  await page.getByLabel(/Instrucciones especiales/).fill("Cortar en porciones");
  await page.getByRole("button", { name: "Agregar a mi pedido" }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Agregado a tu pedido" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Ver mi pedido" }).click();
  const bag = page.getByRole("dialog");
  await bag.getByRole("button", { name: "Aumentar cantidad" }).click();
  await expect(bag).toContainText("$538 MXN");
  await page.reload();
  await page.getByRole("button", { name: /Bolsa de pedido, 2/ }).click();
  await expect(bag).toContainText("Piña");
  await expect(bag).not.toContainText("Cortar en porciones");
  await bag.getByRole("link", { name: "Editar selección" }).click();
  await page.getByRole("button", { name: /^Mediana/ }).click();
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await page.getByRole("button", { name: "Ver mi pedido" }).click();
  await bag.getByRole("link", { name: "Revisar solicitud" }).click();
  await page.getByRole("button", { name: "Ver vista previa" }).click();
  await expect(page.locator(".panel pre")).toContainText("$418 MXN");
  await expect(page.locator("main")).toContainText(
    "No se ha enviado ningún pedido real.",
  );
  await page.goto("/pedido");
  await page.getByRole("button", { name: /Eliminar Clásica/ }).click();
  await expect(
    page.getByText("Tu próximo antojo está esperando."),
  ).toBeVisible();
});
test("Calzone respeta cuatro ingredientes y Alitas muestra 15 salsas", async ({
  page,
}) => {
  await page.goto("/producto/calzone-armado-a-tu-eleccion");
  for (const name of ["Jamón", "Peperoni", "Salami", "Piña"])
    await page.getByRole("button", { name, exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Cebolla", exact: true }),
  ).toBeDisabled();
  await expect(
    page.getByText("4 de 4 ingredientes seleccionados"),
  ).toBeVisible();
  await expect(
    page.getByText("Has alcanzado el máximo de 4 ingredientes."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Piña", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Cebolla", exact: true }),
  ).toBeEnabled();

  await page.goto("/producto/alitas-y-boneless-alitas");
  await expect(page.getByRole("radio")).toHaveCount(15);
  await page.getByText("Mango habanero").click();
  await page.getByRole("button", { name: "Agregar a mi pedido" }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Agregado a tu pedido" }),
  ).toBeVisible();
});
test("Galería, filtro, teclado y restauración del foco", async ({ page }) => {
  await page.goto("/galeria");
  await page
    .getByRole("button", { name: "Nuestro espacio", exact: true })
    .click();
  const first = page.getByRole("button", { name: /^Ampliar/ }).first();
  await expect(page.getByRole("button", { name: /^Ampliar/ })).toHaveCount(2);
  await first.click();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("2 / 2");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(first).toBeFocused();
});
test("Consulta ficticia, menú QR y página 404", async ({ page }) => {
  await page.goto("/reservar");
  await page.getByLabel("Fecha preferida").fill("2099-10-12");
  await page.getByLabel("Hora preferida").fill("18:30");
  await page.getByRole("button", { name: "Ver vista previa" }).click();
  await expect(page.locator(".panel pre")).toContainText("2099-10-12");
  await expect(page.locator("main")).toContainText(
    "No se ha realizado ninguna reservación real.",
  );
  await page.goto("/utilidades/qr");
  await page.getByRole("link", { name: "Abrir menú de mesa" }).click();
  await expect(page).toHaveURL(/source=qr/);
  await expect(page.getByRole("searchbox")).toBeVisible();
  await page.goto("/experiencia");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Más que una mesa.",
  );
  await page.goto("/ubicaciones");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Visítanos en San Martín.",
  );
  await page.goto("/ruta-inexistente");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Parece que este sabor se nos escapó.",
  );
});
