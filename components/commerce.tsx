"use client";
import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  categories,
  products,
  sauces,
  calzoneIngredients,
  pizzaExtras,
  type Product,
} from "@/data/menu";
import { categoryPictures, Photo } from "./editorial";
import { useShop } from "./store";
import {
  singleOptions,
  details,
  matches,
  money,
  normalize,
  findProduct,
  unitPrice,
  lineTotal,
  subtotal,
  hasExtras,
  type Line,
} from "@/lib/cart";

const categoryNotes: Record<string, string> = {
  pizzas:
    "21 especialidades · Mediana $209, Grande $269, Extra grande $299 MXN y Mini $98 MXN en recetas seleccionadas.",
  burgers:
    "17 recetas de la casa acompañadas de papas a la francesa.",
  "alitas-y-boneless":
    "Alitas (450 g) y Boneless (300 g) con 15 salsas y escala de picor.",
  calzone:
    "Armado a tu elección con hasta cuatro ingredientes · $98 MXN.",
  ensaladas:
    "6 ensaladas frescas preparadas al momento · $139 MXN cada una.",
};

function SpiceIndicator({ level }: { level: number }) {
  return (
    <span className="spice-meter" aria-label={`Picor: ${level} de 3`}>
      <span className="spice-dots" aria-hidden="true">
        {[1, 2, 3].map((step) => {
          const state =
            level >= step ? "full" : level >= step - 0.5 ? "half" : "empty";
          return <span key={step} className={`spice-dot spice-${state}`} />;
        })}
      </span>
      <span className="spice-text">Picor {level}/3</span>
    </span>
  );
}

export function Quantity({
  value,
  change,
}: {
  value: number;
  change: (n: number) => void;
}) {
  return (
    <div className="stepper">
      <button
        type="button"
        aria-label="Reducir cantidad"
        disabled={value <= 1}
        onClick={() => change(value - 1)}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <output aria-label="Cantidad">{value}</output>
      <button
        type="button"
        aria-label="Aumentar cantidad"
        disabled={value >= 999}
        onClick={() => change(value + 1)}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

function CategoryBar({ category, qr }: { category: string; qr: boolean }) {
  const scroller = useRef<HTMLElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const syncEdges = () => {
    const el = scroller.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    if (!category) {
      el.scrollTo({ left: 0, behavior: "auto" });
    } else {
      const active = el.querySelector<HTMLElement>('[aria-current="page"]');
      if (active) {
        const navRect = el.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();
        const targetLeft =
          el.scrollLeft +
          (activeRect.left - navRect.left) -
          el.clientWidth / 2 +
          activeRect.width / 2;
        el.scrollTo({ left: Math.max(0, targetLeft), behavior: "auto" });
      }
    }
    const raf = requestAnimationFrame(syncEdges);
    window.addEventListener("resize", syncEdges);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncEdges);
    };
  }, [category]);

  const nudge = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  return (
    <div className="cat-bar">
      <button
        type="button"
        className="cat-scroll-btn"
        aria-label="Desplazar categorías a la izquierda"
        disabled={!canLeft}
        onClick={() => nudge(-1)}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <nav
        ref={scroller}
        className="cat-nav"
        aria-label="Categorías"
        onScroll={syncEdges}
      >
        <Link
          aria-current={!category ? "page" : undefined}
          href={qr ? "/menu?source=qr" : "/menu"}
        >
          Todo el menú
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            aria-current={category === c.slug ? "page" : undefined}
            href={"/menu/" + c.slug}
          >
            {c.name}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="cat-scroll-btn"
        aria-label="Desplazar categorías a la derecha"
        disabled={!canRight}
        onClick={() => nudge(1)}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

function MenuListInner({
  category = "",
  qrProp = false,
}: {
  category?: string;
  qrProp?: boolean;
}) {
  const searchParams = useSearchParams();
  const qr = qrProp || searchParams.get("source") === "qr";
  const [q, setQ] = useState("");
  const visible = products.filter(
    (p) => (!category || p.category === category) && matches(p, q),
  );
  const categoryName = categories.find((c) => c.slug === category)?.name;

  return (
    <div className="wrap page">
      <div className="menu-head">
        <div>
          <p className="kicker">
            {qr ? "Menú de mesa · Acceso directo" : "Carta gastronómica"} · Desde
            2012
          </p>
          <h1>{categoryName ?? "El menú."}</h1>
          <p>Encuentra tu próximo favorito.</p>
        </div>
        <label className="search">
          <Search size={20} aria-hidden="true" />
          <input
            type="search"
            placeholder="Buscar por nombre o ingrediente"
            aria-label="Buscar productos"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
      </div>
      <p className="menu-note">
        Precios de referencia en pesos mexicanos, sujetos a confirmación del
        restaurante.
      </p>
      <div className="menu-layout">
        <CategoryBar category={category} qr={qr} />
        <section>
          {q && (
            <button
              type="button"
              className="text-btn"
              onClick={() => setQ("")}
            >
              Limpiar búsqueda
            </button>
          )}
          {!visible.length && <h2>No encontramos ese antojo.</h2>}
          {categories.map((c, idx) => {
            const rows = visible.filter((p) => p.category === c.slug);
            const pic = categoryPictures[c.slug];
            return (
              rows.length > 0 && (
                <section className="menu-group" key={c.slug} id={c.slug}>
                  {pic && !q.trim() ? (
                    <div className="cat-banner">
                      <div className="cat-banner-media">
                        <Photo
                          id={pic}
                          priority={idx === 0 || category === c.slug}
                          sizes="(max-width: 760px) calc(100vw - 40px), 420px"
                        />
                      </div>
                      <div className="cat-banner-copy">
                        <span className="kicker">
                          Fotografía referencial de la categoría
                        </span>
                        <h2>{c.name}</h2>
                        {categoryNotes[c.slug] && (
                          <p>{categoryNotes[c.slug]}</p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="cat-text-head">
                      <h2>{c.name}</h2>
                      {categoryNotes[c.slug] && <p>{categoryNotes[c.slug]}</p>}
                    </div>
                  )}
                  <div className="menu-rows">
                    {rows.map((p) => (
                      <Link
                        href={"/producto/" + p.slug}
                        className="menu-row"
                        key={p.id}
                      >
                        <div className="menu-row-body">
                          <h3>{p.name}</h3>
                          {p.description && <p>{p.description}</p>}
                        </div>
                        <div className="menu-row-meta">
                          <span className="price">
                            {p.variants.length > 1 ? "Desde " : ""}
                            {money(p.basePriceCents)}
                          </span>
                          <span className="menu-row-cta">
                            Ver detalles
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )
            );
          })}
        </section>
      </div>
    </div>
  );
}

export function MenuList({
  category = "",
  qr = false,
}: {
  category?: string;
  qr?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <div className="wrap page" role="status">
          Cargando la carta de ROMA…
        </div>
      }
    >
      <MenuListInner category={category} qrProp={qr} />
    </Suspense>
  );
}

function ProductDetailInner({
  product: p,
  editProp,
}: {
  product: Product;
  editProp?: string;
}) {
  const searchParams = useSearchParams();
  const edit = editProp ?? searchParams.get("editar") ?? undefined;
  const shop = useShop();
  if (edit && !shop.ready)
    return (
      <p className="wrap page" role="status">
        Cargando tu selección…
      </p>
    );
  return (
    <Builder
      key={p.id + (edit ?? "")}
      p={p}
      existing={shop.lines.find((l) => l.key === edit && l.productId === p.id)}
    />
  );
}

export function ProductDetail({
  product: p,
  edit,
}: {
  product: Product;
  edit?: string;
}) {
  return (
    <Suspense
      fallback={
        <div className="wrap page" role="status">
          Cargando producto…
        </div>
      }
    >
      <ProductDetailInner product={p} editProp={edit} />
    </Suspense>
  );
}

function Builder({ p, existing }: { p: Product; existing?: Line }) {
  const { save, setBag } = useShop(),
    [line, set] = useState<Line>(
      () =>
        existing ?? {
          key: "",
          productId: p.id,
          variant: p.variants[0]?.name ?? "",
          quantity: 1,
          ingredients: [],
          sauce:
            p.category === "alitas-y-boneless" ? (sauces[0]?.name ?? "") : "",
          option: singleOptions(p)[0] ?? "",
          note: "",
        },
    ),
    [feedback, announce] = useState("");
  const update = (part: Partial<Line>) => {
    set({ ...line, ...part });
    announce("");
  };
  const isCal = p.category === "calzone",
    isPizza = p.category === "pizzas",
    hasMini = p.variants.some((v) => v.name === "Mini"),
    choices = isCal
      ? calzoneIngredients
      : isPizza
        ? pizzaExtras
        : [];
  const categoryPhoto = categoryPictures[p.category];
  const hasIngredients = p.ingredients.length > 0;
  const showDistinctLead =
    Boolean(p.description) &&
    (!hasIngredients ||
      normalize(p.description.replace(/\.$/, "")) !==
        normalize(p.ingredients.join(", ")));
  const currentTotal = unitPrice(p, line.variant) * line.quantity;

  return (
    <div className="wrap page product-page">
      <Link className="crumb" href={"/menu/" + p.category}>
        Menú / {categories.find((c) => c.slug === p.category)?.name}
      </Link>
      <div className="detail-grid">
        <div className="product-intro">
          <div className="product-kicker-row">
            <p className="kicker">La carta ROMA</p>
            <Image
              className="product-seal"
              src="/illustrations/capitan.webp"
              alt=""
              width={48}
              height={48}
            />
          </div>
          <h1>{p.name}</h1>
          {showDistinctLead && <p className="lead">{p.description}</p>}
          {p.portion && <p className="portion-note">{p.portion}</p>}
          {(hasIngredients || !isCal) && (
            <>
              <div className="rule" />
              <p className="kicker">Ingredientes</p>
              <p>
                {hasIngredients
                  ? p.ingredients.join(", ")
                  : "Consulta los detalles de esta preparación en el restaurante."}
              </p>
            </>
          )}
          {categoryPhoto && (
            <figure className="product-category-figure">
              <div className="product-category-photo">
                <Photo
                  id={categoryPhoto}
                  priority
                  sizes="(max-width: 760px) calc(100vw - 40px), 560px"
                />
              </div>
              <figcaption className="caption">
                Fotografía referencial de la categoría{" "}
                {categories.find((c) => c.slug === p.category)?.name}.
              </figcaption>
            </figure>
          )}
          <p className="caption">
            Precios de referencia en MXN y disponibilidad sujetos a confirmación.
          </p>
        </div>

        <div className="panel">
          <h2>Tu selección</h2>
          {p.variants.length > 0 && (
            <fieldset>
              <legend>Tamaño o presentación</legend>
              {isPizza && !hasMini && (
                <p className="variant-unavailable" aria-disabled="true">
                  Tamaño Mini no disponible en esta especialidad
                </p>
              )}
              <div className="chips variants-grid">
                {p.variants.map((v) => (
                  <button
                    type="button"
                    key={v.name}
                    aria-pressed={line.variant === v.name}
                    onClick={() => update({ variant: v.name })}
                  >
                    <span>{v.name}</span>
                    <strong>{money(v.priceCents)}</strong>
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {choices.length > 0 && (
            <fieldset>
              <legend>
                {isCal ? "Arma tu calzone" : "Ingredientes extra"}
              </legend>
              <p>
                {isCal
                  ? line.ingredients.length + " de 4 ingredientes seleccionados"
                  : "Precio del extra por confirmar"}
              </p>
              {isCal && line.ingredients.length >= 4 && (
                <p className="limit-notice" role="status">
                  Has alcanzado el máximo de 4 ingredientes.
                </p>
              )}
              <div className="chips">
                {choices.map((i) => {
                  const active = line.ingredients.includes(i);
                  return (
                    <button
                      type="button"
                      key={i}
                      disabled={
                        isCal && !active && line.ingredients.length >= 4
                      }
                      aria-pressed={active}
                      onClick={() =>
                        update({
                          ingredients: active
                            ? line.ingredients.filter((v) => v !== i)
                            : [...line.ingredients, i],
                        })
                      }
                    >
                      {i}
                    </button>
                  );
                })}
              </div>
              {isCal && line.ingredients.length > 0 && (
                <ul
                  className="calzone-summary"
                  aria-label="Ingredientes elegidos"
                >
                  {line.ingredients.map((item) => (
                    <li key={item}>
                      <span>{item}</span>
                      <button
                        type="button"
                        className="chip-remove"
                        aria-label={"Quitar " + item}
                        onClick={() =>
                          update({
                            ingredients: line.ingredients.filter(
                              (v) => v !== item,
                            ),
                          })
                        }
                      >
                        <X size={14} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </fieldset>
          )}
          {p.category === "alitas-y-boneless" && (
            <fieldset>
              <legend>Salsa (1 por porción)</legend>
              <div
                className="sauce-grid"
                role="radiogroup"
                aria-label="Salsas disponibles"
              >
                {sauces.map((s) => {
                  const active = line.sauce === s.name;
                  return (
                    <label
                      key={s.name}
                      className={"sauce-card " + (active ? "is-selected" : "")}
                    >
                      <input
                        type="radio"
                        name="sauce"
                        value={s.name}
                        checked={active}
                        onChange={() => update({ sauce: s.name })}
                      />
                      <span className="sauce-head">
                        <strong>{s.name}</strong>
                        <SpiceIndicator level={s.spice} />
                      </span>
                      <span className="sauce-desc">{s.description}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
          {singleOptions(p).length > 0 && (
            <label>
              Elige una opción
              <select
                value={line.option}
                onChange={(e) => update({ option: e.target.value })}
              >
                {singleOptions(p).map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          )}
          <label>
            Instrucciones especiales (opcional)
            <textarea
              value={line.note}
              maxLength={300}
              onChange={(e) => update({ note: e.target.value })}
            />
          </label>
          <div className="quantity-row">
            <span className="kicker">Cantidad</span>
            <Quantity
              value={line.quantity}
              change={(quantity) => update({ quantity })}
            />
          </div>

          <div className="builder-sticky-action">
            <div className="builder-summary-meta">
              <div className="spread">
                <span className="subtotal-label">Subtotal de referencia</span>
                <strong>{money(currentTotal)}</strong>
              </div>
              {isPizza && line.ingredients.length > 0 && (
                <p className="caption">
                  +{line.ingredients.length} extra(s) · Precio del extra por
                  confirmar
                </p>
              )}
            </div>
            <button
              type="button"
              className="btn builder-submit-btn"
              onClick={() => {
                if (
                  save({ ...line, key: existing?.key ?? crypto.randomUUID() })
                )
                  announce(
                    existing ? "Cambios guardados" : "Agregado a tu pedido",
                  );
              }}
            >
              {existing ? "Guardar cambios" : "Agregar a mi pedido"}
            </button>
            <div role="status" className="builder-status">
              {feedback && <p>{feedback}</p>}
            </div>
            {feedback && (
              <div className="actions builder-feedback-links">
                <Link href="/menu">Seguir explorando</Link>
                <button
                  type="button"
                  className="text-btn"
                  onClick={() => setBag(true)}
                >
                  Ver mi pedido
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Cart({ close = () => {} }: { close?: () => void }) {
  const { lines, ready, save, remove, clear } = useShop();
  if (!ready) return <p role="status">Cargando pedido…</p>;
  if (!lines.length)
    return (
      <div className="empty">
        <ShoppingBag aria-hidden="true" />
        <h2>Tu próximo antojo está esperando.</h2>
        <Link className="btn" href="/menu" onClick={close}>
          Explorar el menú
        </Link>
      </div>
    );
  return (
    <>
      <ul className="cart-lines">
        {lines.map((l) => (
          <li key={l.key}>
            <div className="spread">
              <h3>{findProduct(l.productId)!.name}</h3>
              <button
                type="button"
                className="icon"
                aria-label={"Eliminar " + findProduct(l.productId)!.name}
                onClick={() => remove(l.key)}
              >
                <Trash2 size={18} aria-hidden="true" />
              </button>
            </div>
            <p>{details(l)}</p>
            {hasExtras(l) && <small>Precio del extra por confirmar</small>}
            <div className="spread">
              <Quantity
                value={l.quantity}
                change={(quantity) => save({ ...l, quantity })}
              />
              <strong>{money(lineTotal(l))}</strong>
            </div>
            <Link
              className="crumb"
              href={
                "/producto/" +
                findProduct(l.productId)!.slug +
                "?editar=" +
                encodeURIComponent(l.key)
              }
              onClick={close}
            >
              Editar selección
            </Link>
          </li>
        ))}
      </ul>
      <div className="spread">
        <strong>Subtotal de referencia</strong>
        <strong>{money(subtotal(lines))}</strong>
      </div>
      {lines.some(hasExtras) && <p>Precio del extra por confirmar</p>}
      <div className="actions">
        <Link className="btn" href="/pedido/solicitud" onClick={close}>
          Revisar solicitud
        </Link>
        <button type="button" className="text-btn" onClick={clear}>
          Vaciar pedido
        </button>
      </div>
    </>
  );
}
