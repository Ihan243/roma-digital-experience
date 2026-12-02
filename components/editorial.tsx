import Image from "next/image";
import Link from "next/link";

export const pictures = {
  pizza: [
    "/images/food/pizza-presentacion.webp",
    "Pizza artesanal de ROMA servida sobre tabla de madera",
  ],
  pizzaPapas: [
    "/images/food/pizza-papas.webp",
    "Pizza de especialidad de ROMA servida en tabla de madera",
  ],
  pizzaFigs: [
    "/images/food/pizza-aceitunas.webp",
    "Detalle de pizza artesanal de ROMA en mesa",
  ],
  garden: [
    "/images/food/pizza-jardin.webp",
    "Pizza de especialidad en el jardín de ROMA",
  ],
  burger: [
    "/images/food/burger-principal.webp",
    "Hamburguesa crujiente de la carta de ROMA",
  ],
  wings: [
    "/images/food/botana.webp",
    "Porción bañada en salsa con pepino, cebolla morada y limón",
  ],
  patio: [
    "/images/restaurant/patio-principal.webp",
    "Patio exterior de ROMA con mosaicos artesanales, arco de ladrillo y piso de piedra",
  ],
  terrace: [
    "/images/restaurant/terraza.webp",
    "Mesas y sombrillas de la terraza al aire libre de ROMA",
  ],
  craft: [
    "/images/craftsmanship/preparacion-masa.webp",
    "Preparación artesanal de masa en la cocina de ROMA",
  ],
  dough: [
    "/images/craftsmanship/elaboracion-masa.webp",
    "Manos estirando masa fresca en cocina de ROMA",
  ],
  boxes: [
    "/images/packaging/roma-cajas.webp",
    "Cajas ilustradas con patrones geométricos de ROMA",
  ],
  boxesLight: [
    "/images/packaging/cajas-luz.webp",
    "Cajas de pizza ROMA bajo luz natural",
  ],
  package: [
    "/images/packaging/roma-empaque.webp",
    "Bolsa de papel para llevar con identidad ROMA",
  ],
  salad: [
    "/images/food/ensalada.webp",
    "Ensalada fresca servida con aderezo en ROMA",
  ],
  fish: [
    "/brand/roma-brand-fish.webp",
    "Wordmark geométrico ROMA y grabado marino de pez",
  ],
  medallion: [
    "/brand/roma-medallion.webp",
    "Medallón ilustrado clásico ROMA 2012",
  ],
} as const;

export type Pic = keyof typeof pictures;

export const categoryPictures: Partial<Record<string, Pic>> = {
  pizzas: "pizzaPapas",
  burgers: "burger",
  "alitas-y-boneless": "wings",
  calzone: "craft",
  ensaladas: "salad",
};

export function Photo({
  id,
  priority = false,
  sizes = "(max-width: 760px) calc(100vw - 40px), (max-width: 1440px) 48vw, 680px",
}: {
  id: Pic;
  priority?: boolean;
  sizes?: string;
}) {
  const [src, alt] = pictures[id];
  return (
    <Image
      fill
      sizes={sizes}
      quality={80}
      src={src}
      alt={alt}
      priority={priority}
    />
  );
}

export function Story({
  id,
  label,
  title,
  copy,
  href,
  cta,
  reverse = false,
}: {
  id: Pic;
  label: string;
  title: string;
  copy: string;
  href: string;
  cta: string;
  reverse?: boolean;
}) {
  return (
    <section className={"wrap story " + (reverse ? "reverse" : "")}>
      <div className="photobox">
        <Photo id={id} />
      </div>
      <div className="story-copy">
        <p className="kicker">{label}</p>
        <h2>{title}</h2>
        <p>{copy}</p>
        <Link className="under" href={href}>
          {cta}
        </Link>
      </div>
    </section>
  );
}
