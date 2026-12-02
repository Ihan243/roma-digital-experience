"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useShop } from "./store";
import { Cart } from "./commerce";
import { Photo } from "./editorial";
import { today, validReservation, reservationMessage } from "@/lib/reservation";
import { orderMessage, subtotal, money } from "@/lib/cart";
export function Request({
  booking = false,
  preview = false,
}: {
  booking?: boolean;
  preview?: boolean;
}) {
  const shop = useShop(),
    router = useRouter(),
    [status, setStatus] = useState("");
  const r = shop.reservation,
    person = booking ? r : shop.order;
  const base = booking ? "/reservar" : "/pedido/solicitud",
    destination = booking ? "/reservar/preview" : "/pedido/preview";
  const edit = (part: Partial<typeof r>) =>
    booking
      ? shop.setReservation({ ...r, ...part })
      : shop.setOrder({ ...shop.order, ...part });
  if (!booking && (!shop.ready || !shop.lines.length))
    return (
      <div className="wrap page">
        <Cart />
      </div>
    );
  if (preview && booking && !validReservation(r))
    return (
      <div className="wrap page">
        <h1>Consulta tu reservación.</h1>
        <Link className="btn" href="/reservar">
          Completar consulta
        </Link>
      </div>
    );
  const message = booking
    ? reservationMessage(r)
    : orderMessage(shop.lines, person.name, person.contact);
  const notice = booking
    ? "Esta es una demostración. No se ha realizado ninguna reservación real."
    : "Esta es una demostración. No se ha enviado ningún pedido real.";
  return (
    <div className="wrap page">
      <p className="kicker">
        {booking ? "Una mesa en ROMA" : "Tu selección ROMA"}
      </p>
      <h1>
        {preview
          ? "Vista previa."
          : booking
            ? "Consulta una reservación."
            : "Revisa tu solicitud."}
      </h1>
      <div className="detail-grid">
        <div>
          {booking ? (
            <div className="photobox">
              <Photo id="patio" />
            </div>
          ) : (
            <>
              <h2>Tu pedido</h2>
              <pre>
                {orderMessage(shop.lines, "", "").split("Modalidad:")[0]}
              </pre>
              <Link className="under" href="/pedido">
                Editar pedido
              </Link>
            </>
          )}
          <p>{notice}</p>
        </div>
        {preview ? (
          <section className="panel">
            <h2>Mensaje de consulta</h2>
            <pre>{message}</pre>
            <button
              className="btn"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setStatus("Mensaje copiado");
                } catch {
                  setStatus("Selecciona el texto del mensaje para copiarlo.");
                }
              }}
            >
              Copiar mensaje
            </button>
            <Link className="under" href={base}>
              Editar solicitud
            </Link>
            <p role="status">{status}</p>
          </section>
        ) : (
          <form
            className="panel"
            onSubmit={(e) => {
              e.preventDefault();
              if (booking && !validReservation(r)) {
                setStatus("Revisa la fecha, la hora y los datos de ejemplo.");
                return;
              }
              if (!person.name.trim()) {
                setStatus("Escribe un nombre ficticio.");
                return;
              }
              router.push(destination);
            }}
          >
            <h2>
              {booking ? "Preferencias de visita" : "Recoger en el restaurante"}
            </h2>
            {booking ? (
              <>
                <label>
                  Fecha preferida
                  <input
                    required
                    type="date"
                    min={today()}
                    value={r.date}
                    onChange={(e) => edit({ date: e.target.value })}
                  />
                </label>
                <label>
                  Hora preferida
                  <input
                    required
                    type="time"
                    value={r.time}
                    onChange={(e) => edit({ time: e.target.value })}
                  />
                </label>
                <label>
                  Número de personas
                  <input
                    required
                    type="number"
                    min="1"
                    max="999"
                    step="1"
                    value={r.guests}
                    onChange={(e) => edit({ guests: e.target.value })}
                  />
                </label>
              </>
            ) : (
              <p>
                Modalidad sujeta a confirmación. Subtotal de referencia:{" "}
                {money(subtotal(shop.lines))}.
              </p>
            )}
            <p>Usa datos ficticios para esta demostración.</p>
            <label>
              Nombre de ejemplo
              <input
                required
                maxLength={80}
                autoComplete="off"
                value={person.name}
                onChange={(e) => edit({ name: e.target.value })}
              />
            </label>
            <label>
              Correo de ejemplo
              <input
                required
                type="email"
                maxLength={120}
                autoComplete="off"
                value={person.contact}
                onChange={(e) => edit({ contact: e.target.value })}
              />
            </label>
            {booking && (
              <label>
                Comentarios (opcional)
                <textarea
                  maxLength={300}
                  value={r.comments}
                  onChange={(e) => edit({ comments: e.target.value })}
                />
              </label>
            )}
            <button className="btn">Ver vista previa</button>
            <p role="alert">{status}</p>
          </form>
        )}
      </div>
    </div>
  );
}
