import {
  products,
  calzoneIngredients,
  pizzaExtras,
  sauces,
  type Product,
} from "@/data/menu";

export type Line = {
  key: string;
  productId: string;
  variant: string;
  quantity: number;
  ingredients: string[];
  sauce: string;
  option: string;
  note: string;
};
export const storageKey = "roma.pedido.v1";
export const findProduct = (id: string) => products.find((p) => p.id === id);
export const money = (cents: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(cents / 100) + " MXN";
export const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
export const matches = (p: Product, query: string) =>
  normalize([p.name, p.description, ...p.ingredients].join(" ")).includes(
    normalize(query),
  );
export const validQuantity = (n: unknown) =>
  typeof n === "number" && Number.isSafeInteger(n) && n >= 1 && n <= 999;
export const unitPrice = (p: Product, variant: string) =>
  p.variants.find((v) => v.name === variant)?.priceCents ?? p.basePriceCents;
export const singleOptions = (p: Product) =>
  ["calzone", "pizzas", "alitas-y-boneless"].includes(p.category)
    ? []
    : p.options;
export function validLine(value: unknown): value is Line {
  if (!value || typeof value !== "object") return false;
  const l = value as Line,
    p = findProduct(l.productId);
  if (
    !p ||
    typeof l.key !== "string" ||
    !/^[\w-]{1,80}$/.test(l.key) ||
    !validQuantity(l.quantity) ||
    typeof l.note !== "string" ||
    l.note.length > 300
  )
    return false;
  if (
    p.variants.length
      ? !p.variants.some((v) => v.name === l.variant)
      : l.variant !== ""
  )
    return false;
  const allowed =
    p.category === "calzone"
      ? calzoneIngredients
      : p.category === "pizzas"
        ? pizzaExtras
        : [];
  if (
    !Array.isArray(l.ingredients) ||
    !l.ingredients.every((i) => allowed.includes(i)) ||
    new Set(l.ingredients).size !== l.ingredients.length ||
    (p.category === "calzone" && l.ingredients.length > 4)
  )
    return false;
  if (
    p.category === "alitas-y-boneless"
      ? !sauces.some((s) => s.name === l.sauce)
      : l.sauce !== ""
  )
    return false;
  return singleOptions(p).length
    ? singleOptions(p).includes(l.option)
    : l.option === "";
}
export function restore(raw: string | null): Line[] {
  try {
    const data = JSON.parse(raw ?? "null");
    if (data?.version !== 1 || !Array.isArray(data.lines)) return [];
    const seen = new Set<string>();
    return data.lines.flatMap((row: unknown) => {
      if (!row || typeof row !== "object") return [];
      const l = { ...row, note: "" };
      if (!validLine(l) || seen.has(l.key)) return [];
      seen.add(l.key);
      return [l];
    });
  } catch {
    return [];
  }
}
export const serialize = (lines: Line[]) =>
  JSON.stringify({
    version: 1,
    lines: lines
      .filter(validLine)
      .map((l) => ({
        key: l.key,
        productId: l.productId,
        variant: l.variant,
        quantity: l.quantity,
        ingredients: l.ingredients,
        sauce: l.sauce,
        option: l.option,
      })),
  });
export const lineTotal = (l: Line) =>
  unitPrice(findProduct(l.productId)!, l.variant) * l.quantity;
export const subtotal = (lines: Line[]) =>
  lines.reduce((sum, l) => sum + lineTotal(l), 0);
export const details = (l: Line) =>
  [l.variant, l.sauce, l.option, ...l.ingredients, l.note]
    .filter(Boolean)
    .join(" · ");
export const hasExtras = (l: Line) =>
  findProduct(l.productId)?.category === "pizzas" && l.ingredients.length > 0;
export function orderMessage(lines: Line[], name: string, contact: string) {
  return [
    "Hola, ROMA. Me gustaría consultar el siguiente pedido:",
    "",
    ...lines.map((l) =>
      [
        l.quantity + " × " + findProduct(l.productId)!.name,
        details(l),
        money(lineTotal(l)),
      ]
        .filter(Boolean)
        .join(" — "),
    ),
    "",
    "Subtotal de referencia: " + money(subtotal(lines)),
    ...(lines.some(hasExtras) ? ["Precio del extra por confirmar."] : []),
    "Modalidad: Recoger en el restaurante, sujeta a confirmación.",
    "Datos ficticios: " + name + " · " + contact,
    "Quedo pendiente de la confirmación. Gracias.",
  ].join("\n");
}
