const address =
  "Av. Juárez #135, planta alta, San Martín de Hidalgo, Jalisco, México, C.P. 46770.";
export const business = {
  name: "ROMA — Aromas y Sabores",
  place: "San Martín de Hidalgo, Jalisco",
  address,
  phone: "+52 384 109 4110",
  tel: "tel:+523841094110",
  timezone: "America/Mexico_City",
  directions:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(address),
  social: [
    ["Instagram", "https://www.instagram.com/roma_aromasysabores/"],
    [
      "Facebook · Pizza Roma San Martín",
      "https://www.facebook.com/PIZZAROMASANMARTIN",
    ],
    [
      "Facebook · Roma Pizzería Trendy",
      "https://www.facebook.com/ROMAPIZZERIATRENDY",
    ],
  ],
  hours: [
    ["Lunes", "Cerrado"],
    ["Martes", "14:00–22:30"],
    ["Miércoles", "14:00–22:30"],
    ["Jueves", "14:00–22:30"],
    ["Viernes", "14:00–22:45"],
    ["Sábado", "14:00–22:45"],
    ["Domingo", "14:30–22:45"],
  ],
};
export const demo = {
  liveOrders: false,
  liveReservations: false,
  indexable: false,
} as const;
export const nav = [
  ["Inicio", "/"],
  ["Menú", "/menu"],
  ["Experiencia", "/experiencia"],
  ["Galería", "/galeria"],
  ["Ubicación", "/ubicaciones"],
];
