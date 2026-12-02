import Link from "next/link";
import { business as b } from "@/data/business";
import { Photo } from "@/components/editorial";

export const metadata = {
  title: "Ubicación y contacto",
  description:
    "Dirección, teléfono de referencia, servicios disponibles y horarios por confirmar de ROMA en San Martín de Hidalgo, Jalisco.",
};

export default function Page() {
  return (
    <div className="wrap page">
      <p className="kicker">Ubicación y contacto</p>
      <h1>Visítanos en San Martín.</h1>
      <div className="detail-grid">
        <div>
          <div className="photobox">
            <Photo id="patio" priority />
          </div>
          <h2>El patio de ROMA.</h2>
          <p>Consumo en el lugar · Terraza y mesas al aire libre.</p>
          <p>{b.address}</p>
          <a
            className="under"
            href={b.directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            Cómo llegar en Google Maps
          </a>
        </div>
        <div className="panel">
          <h2>Horarios de referencia</h2>
          <p>Horarios pendientes de confirmación por el restaurante.</p>
          {b.hours.map(([d, t]) => (
            <div className="spread hours" key={d}>
              <span>{d}</span>
              <span>{t}</span>
            </div>
          ))}
          <a className="under" href={b.tel}>
            {b.phone}
          </a>
          <p className="caption">
            Canal oficial de WhatsApp pendiente de confirmación.
          </p>
          <Link className="btn" href="/reservar">
            Consultar reservación
          </Link>
          <details>
            <summary>Referencias en redes sociales</summary>
            <p>La relación entre estos perfiles está por confirmar.</p>
            {b.social.map(([n, u]) => (
              <p key={u}>
                <a href={u} target="_blank" rel="noopener noreferrer">
                  {n}
                </a>
              </p>
            ))}
          </details>
        </div>
      </div>
    </div>
  );
}
