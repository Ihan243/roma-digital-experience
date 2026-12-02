import { describe, it, expect } from "vitest";
import { products, calzoneIngredients, categories, sauces } from "@/data/menu";
import {
  restore,
  serialize,
  validLine,
  validQuantity,
  lineTotal,
  subtotal,
  matches,
  orderMessage,
  unitPrice,
  type Line,
} from "@/lib/cart";
import { business, demo } from "@/data/business";
import { validReservation, today } from "@/lib/reservation";
const base: Line = {
  key: "a",
  productId: "pizzas-clasica",
  variant: "Mediana",
  quantity: 2,
  ingredients: [],
  sauce: "",
  option: "",
  note: "texto temporal",
};
describe("Carta de referencia", () => {
  it("conserva el inventario y la tabla de tamaños", () => {
    expect(categories).toHaveLength(12);
    expect(new Set(products.map((p) => p.id)).size).toBe(99);
    const pizzas = products.filter((p) => p.category === "pizzas");
    expect(pizzas).toHaveLength(21);
    expect(
      pizzas.filter((p) => p.variants.some((v) => v.name === "Mini")),
    ).toHaveLength(9);
    for (const p of pizzas) expect(unitPrice(p, "Grande")).toBe(26900);
    expect(
      validLine({ ...base, productId: "pizzas-griega", variant: "Mini" }),
    ).toBe(false);
  });
  it("busca nombres e ingredientes sin acentos", () => {
    expect(
      matches(
        products.find((p) => p.id === base.productId)!,
        "CLASICA",
      ),
    ).toBe(true);
    expect(products.some((p) => matches(p, "camaron"))).toBe(true);
  });
  it("mantiene indicadores parciales", () =>
    expect(sauces.find((s) => s.name === "Aguachile")?.spice).toBe(1.5));
});
describe("Pedido local", () => {
  it("valida cantidades", () => {
    for (const n of [0, -2, NaN, Infinity, 1.5, "2", 1000])
      expect(validQuantity(n)).toBe(false);
    expect(validQuantity(3)).toBe(true);
  });
  it("calcula partidas y subtotal en centavos", () => {
    expect(lineTotal(base)).toBe(41800);
    expect(subtotal([base, { ...base, variant: "Grande" }])).toBe(95600);
  });
  it("conserva selecciones distintas y excluye texto libre", () => {
    const raw = serialize([base, { ...base, key: "b", ingredients: ["Piña"] }]);
    expect(raw).not.toContain(base.note);
    expect(restore(raw).map((l) => l.ingredients)).toEqual([[], ["Piña"]]);
    expect(restore(raw)[0].note).toBe("");
  });
  it("descarta versiones, partidas o ingredientes inválidos", () => {
    for (const raw of [
      "{",
      "null",
      JSON.stringify({ version: 0, lines: [base] }),
      JSON.stringify({
        version: 1,
        lines: [
          { ...base, productId: "obsoleto" },
          { ...base, ingredients: ["otro"] },
          null,
        ],
      }),
    ])
      expect(restore(raw)).toEqual([]);
  });
  it("acepta cero a cuatro ingredientes en calzone", () => {
    const cal = {
      ...base,
      productId: "calzone-armado-a-tu-eleccion",
      variant: "",
    };
    for (let n = 0; n <= 5; n++)
      expect(
        validLine({ ...cal, ingredients: calzoneIngredients.slice(0, n) }),
      ).toBe(n <= 4);
  });
  it("genera una consulta con cotización pendiente", () => {
    const message = orderMessage(
      [{ ...base, ingredients: ["Piña"] }],
      "Ejemplo",
      "contacto@example.com",
    );
    for (const token of [
      "2 × Clásica",
      "Mediana",
      "Piña",
      "$418 MXN",
      "Precio del extra por confirmar",
      base.note,
    ])
      expect(message).toContain(token);
  });
});
it("configura contacto, horario y demostración", () => {
  expect(business.tel).toBe("tel:" + business.phone.replaceAll(" ", ""));
  expect(business.hours).toHaveLength(7);
  expect(demo.liveOrders || demo.liveReservations || demo.indexable).toBe(
    false,
  );
});
it("valida fechas de calendario y comensales", () => {
  const r = {
    name: "Ejemplo",
    contact: "ejemplo@example.com",
    date: today(),
    time: "17:30",
    guests: "2",
    comments: "",
  };
  expect(validReservation(r)).toBe(true);
  for (const part of [
    { date: "2099-02-30" },
    { date: "2000-01-01" },
    { guests: "1.5" },
    { guests: "0" },
    { time: "25:00" },
  ])
    expect(validReservation({ ...r, ...part })).toBe(false);
});
