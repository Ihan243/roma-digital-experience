import Link from "next/link";
import { Photo } from "@/components/editorial";

export const metadata = {
  title: "La experiencia",
  description:
    "Conoce el espacio, el patio, la cocina y la identidad gráfica de ROMA en San Martín de Hidalgo desde 2012.",
};

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="kicker">
              <i />
              La experiencia ROMA · Desde 2012
            </p>
            <h1>Más que una mesa.</h1>
            <p className="hero-copy">
              Aromas, sabores y momentos que enriquecen el alma en el corazón de
              San Martín de Hidalgo, Jalisco.
            </p>
            <div className="actions">
              <Link className="btn light" href="/menu">
                Explorar el menú
              </Link>
              <Link className="btn btn-outline" href="/ubicaciones">
                Visítanos
              </Link>
            </div>
          </div>
          <figure>
            <div className="hero-frame">
              <div>
                <Photo id="patio" priority />
              </div>
            </div>
            <figcaption>
              <span>Patio exterior con mosaico artesanal</span>
              <span>Est. 2012</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap section essence-split">
        <div>
          <p className="kicker">Nuestra esencia</p>
          <h2>Una identidad que se disfruta.</h2>
        </div>
        <div>
          <p className="lead-body">
            ROMA es un encuentro entre sabores, creatividad gastronómica y
            hospitalidad. Desde 2012 hemos construido un espacio donde la cocina
            casual se vive con calidez, carácter gráfico propio y gusto por el
            detalle.
          </p>
          <p className="caption">
            Cada visita combina platillos preparados al momento con una
            atmósfera relajada para disfrutar sin prisas.
          </p>
        </div>
      </section>

      <section className="ivory">
        <div className="wrap story">
          <div className="photo-pair-vertical">
            <div className="photobox-tall">
              <Photo id="craft" />
            </div>
            <div className="photobox-tall offset-top">
              <Photo id="dough" />
            </div>
          </div>
          <div className="story-copy">
            <p className="kicker">Oficio y cocina</p>
            <h2>Todo comienza con los detalles.</h2>
            <p>
              De la masa a la mesa, cada preparación reúne una combinación
              distinta de texturas y sabores. La carta invita a elegir, probar y
              compartir.
            </p>
            <Link className="under" href="/menu">
              Explorar el menú
            </Link>
          </div>
        </div>
      </section>

      <section className="ink">
        <div className="wrap story reverse">
          <div className="photo-pair">
            <div className="photobox">
              <Photo id="terrace" />
            </div>
            <div className="photobox">
              <Photo id="pizza" />
            </div>
          </div>
          <div className="story-copy">
            <p className="kicker">Nuestro patio</p>
            <h2>Hay momentos que saben mejor juntos.</h2>
            <p>
              Nuestra terraza al aire libre en planta alta invita a alargar la
              sobremesa entre mosaicos, piedra, luces cálidas y buena compañía.
            </p>
            <Link className="under" href="/reservar">
              Consultar reservación
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-heading">
          <div>
            <p className="kicker">Identidad gráfica · 2012</p>
            <h2>Un universo visual propio.</h2>
          </div>
          <Link className="under" href="/galeria">
            Explorar la galería
          </Link>
        </div>
        <div className="identity-triptych">
          <figure className="identity-card dark">
            <div className="photobox">
              <Photo id="fish" />
            </div>
            <figcaption>Wordmark y grabado marino</figcaption>
          </figure>
          <figure className="identity-card">
            <div className="photobox">
              <Photo id="medallion" />
            </div>
            <figcaption>Medallón clásico 2012</figcaption>
          </figure>
          <figure className="identity-card">
            <div className="photobox">
              <Photo id="boxes" />
            </div>
            <figcaption>Patrones geométricos</figcaption>
          </figure>
        </div>
      </section>

      <section className="ivory">
        <div className="wrap story">
          <div className="photo-pair-vertical">
            <div className="photobox-tall">
              <Photo id="boxesLight" />
            </div>
            <div className="photobox-tall offset-top">
              <Photo id="package" />
            </div>
          </div>
          <div className="story-copy">
            <p className="kicker">Empaque y detalle</p>
            <h2>Llévate un pedacito de ROMA.</h2>
            <p>
              Peces grabados, líneas geométricas y cajas ilustradas acompañan
              los sabores de ROMA más allá del patio.
            </p>
            <Link className="under" href="/menu">
              Armar mi selección
            </Link>
          </div>
        </div>
      </section>

      <section className="ink">
        <div className="wrap section final-cta">
          <p className="kicker">Visítanos en San Martín de Hidalgo</p>
          <h2>Los buenos momentos tienen sabor.</h2>
          <div className="actions centered">
            <Link className="btn light" href="/menu">
              Explorar el menú
            </Link>
            <Link className="btn btn-outline" href="/ubicaciones">
              Conoce nuestra ubicación
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
