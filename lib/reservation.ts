import { business } from "@/data/business";
export function today() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: business.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
export type Reservation = {
  name: string;
  contact: string;
  date: string;
  time: string;
  guests: string;
  comments: string;
};
export function validReservation(r: Reservation) {
  const date = new Date(r.date + "T12:00:00Z");
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(r.date) &&
    Number.isFinite(date.valueOf()) &&
    date.toISOString().slice(0, 10) === r.date &&
    r.date >= today() &&
    /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(r.time) &&
    /^[1-9]\d{0,2}$/.test(r.guests) &&
    !!r.name.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.contact) &&
    r.comments.length <= 300
  );
}
export function reservationMessage(r: Reservation) {
  return [
    "Hola, ROMA. Me gustaría consultar una reservación.",
    "Fecha preferida: " + r.date,
    "Hora preferida: " + r.time,
    "Personas: " + r.guests,
    "Datos ficticios: " + r.name + " · " + r.contact,
    r.comments && "Comentarios: " + r.comments,
    "Quedo pendiente de la confirmación. Gracias.",
  ]
    .filter(Boolean)
    .join("\n");
}
