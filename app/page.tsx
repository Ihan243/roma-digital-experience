import Link from "next/link";
import { MapPin } from "lucide-react";
import { Photo, Story } from "@/components/editorial";
import { categories, products } from "@/data/menu";
import { business } from "@/data/business";
import { money } from "@/lib/cart";

const moreFromMenu = [
  "pizzas-francia",
  "pizzas-singapur",
  "alitas-y-boneless-alitas",
  "calzone-armado-a-tu-eleccion",
  "limonadas-maracuya",
];

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 3);
  const quickPicks = moreFromMenu
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="kicker">
              <i />
              Desde 2012 · Jalisco, México
            </p>
            <h1>
              Aromas y sabores <em>que enriquecen</em> el alma.
            </h1>
            <p className="hero-copy">
              Sabores que sorprenden, momentos que se comparten y una
              experiencia con personalidad propia.
            </p>
            <div className="actions">
              <Link className="btn light" href="/menu">
                Explorar el menú
              </Link>
              <Link className="btn btn-outline" href="/experiencia">
                Conoce ROMA
              </Link>
            </div>
          </div>
          <figure>
            <div className="hero-frame">
              <div>
                <Photo id="pizza" priority />
              </div>
            </div>
            <figcaption>
              <span>Una experiencia que va más allá del sabor</span>
              <span>Est. 2012</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="strip">
        <div className="wrap spread">
          <div>
            <span className="mosaic" aria-hidden="true" />
            Buena comida. Buenos momentos. Mucha personalidad.
          </div>
          <span className="kicker">Ameca, Jalisco</span>
        </div>
      </div>

      <section className="wrap section">
        <div className="section-heading">
          <div>
            <p className="kicker">Descubre nuestros sabores</p>
            <h2>¿Qué se te antoja hoy?</h2>
          </div>
          <Link className="under" href="/menu">
            Ver todo el menú
          </Link>
        </div>
        <div className="categories">
          <Link href="/menu/pizzas" className="pizza-feature">
            <div className="photobox">
              <Photo id="garden" />
            </div>
            <div>
              <small>21 especialidades · Desde $98 MXN</small>
              <h3>Pizzas</h3>
            </div>
          </Link>
          <div className="cat-index">
            {categories
              .filter((c) => c.slug !== "pizzas")
              .map((c) => (
                <Link href={"/menu/" + c.slug} key={c.slug}>
                  {c.name}
                </Link>
              ))}
            <Link href="/menu" className="cat-index-all">
              Ver toda la carta
            </Link>
          </div>
        </div>
      </section>

      <section className="ivory">
        <div className="wrap section">
          <div className="section-heading">
            <div>
              <p className="kicker">Selección ROMA</p>
              <h2>De nuestra carta.</h2>
            </div>
            <p className="caption">
              Precios de referencia en MXN sujetos a confirmación.
            </p>
          </div>
          <div className="featured-grid">
            {featured.map((p) => (
              <Link
                key={p.id}
                href={"/producto/" + p.slug}
                className="featured-card"
              >
                <small>
                  {categories.find((c) => c.slug === p.category)?.name}
                </small>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <strong>
                  {p.variants.length > 1 ? "Desde " : ""}
                  {money(p.basePriceCents)}
                </strong>
              </Link>
            ))}
            <div className="more-menu-card">
              <small className="kicker">Más del menú</small>
              <ul className="more-menu-list">
                {quickPicks.map((p) => (
                  <li key={p.id}>
                    <Link href={"/producto/" + p.slug}>
                      <span>{p.name}</span>
                      <strong>
                        {p.variants.length > 1 ? "Desde " : ""}
                        {money(p.basePriceCents)}
                      </strong>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="under" href="/menu">
                Explorar 99 opciones
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Story
        id="craft"
        label="En la cocina"
        title="Todo comienza con los detalles."
        copy="Las manos, la masa y el tiempo que se comparte alrededor de una pizza."
        href="/experiencia"
        cta="Conoce nuestra cocina"
      />

      <Story
        reverse
        id="patio"
        label="El espacio ROMA"
        title="Hay lugares que se sienten diferente."
        copy="Entre sabores, detalles y buenas conversaciones, cada visita se convierte en un momento para recordar."
        href="/experiencia"
        cta="Descubre la experiencia ROMA"
      />

      <section className="ink">
        <div className="wrap section">
          <div className="section-heading">
            <h2>ROMA en imágenes.</h2>
            <Link className="under" href="/galeria">
              Ver galería
            </Link>
          </div>
          <div className="photo-pair">
            <div className="photobox">
              <Photo id="terrace" />
            </div>
            <div className="photobox">
              <Photo id="burger" />
            </div>
          </div>
        </div>
      </section>

      <Story
        id="package"
        label="ROMA para llevar"
        title="Llévate un pedacito de ROMA."
        copy="Hasta la caja lleva un poco de nuestra identidad. Explora la carta y arma tu selección."
        href="/menu"
        cta="Preparar mi pedido"
      />

      <section className="ivory">
        <div className="wrap section location-split">
          <div>
            <p className="kicker">Ameca, Jalisco</p>
            <h2>Nos vemos en Ameca.</h2>
            <div className="location-meta">
              <p>
                <strong>Dirección</strong>
                <span>{business.address}</span>
              </p>
              <p>
                <strong>Teléfono y servicios</strong>
                <span>
                  <a className="under" href={business.tel}>
                    {business.phone}
                  </a>{" "}
                  · Consumo en el lugar y terraza al aire libre.
                </span>
              </p>
              <p>
                <strong>Horarios de referencia (por confirmar)</strong>
                <span>
                  Mar–Jue {business.hours[1][1]} · Vie–Sáb {business.hours[4][1]} · Dom{" "}
                  {business.hours[6][1]} · Lunes cerrado
                </span>
              </p>
            </div>
            <div className="actions">
              <a
                className="btn"
                href={business.directions}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver en Google Maps
              </a>
              <Link className="under" href="/ubicaciones">
                Ver horarios y ubicación
              </Link>
            </div>
          </div>
          <div className="location-card">
            <MapPin size={28} aria-hidden="true" />
            <h3>{business.place}</h3>
            <a
              className="under"
              href={business.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              Mariano Matamoros 39, Centro
            </a>
          </div>
        </div>
      </section>

      <div className="wrap section final-cta">
        <h2>¿Compartimos la mesa?</h2>
        <Link className="btn" href="/reservar">
          Consultar reservación
        </Link>
      </div>
    </>
  );
}
