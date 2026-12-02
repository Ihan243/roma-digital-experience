export const categories = [
  { slug: "pizzas", name: "Pizzas" },
  { slug: "burgers", name: "Burgers" },
  { slug: "alitas-y-boneless", name: "Alitas y boneless" },
  { slug: "para-botanear", name: "Para botanear" },
  { slug: "baguettes", name: "Baguettes" },
  { slug: "calzone", name: "Calzone" },
  { slug: "ensaladas", name: "Ensaladas" },
  { slug: "bebidas-fresh", name: "Bebidas fresh sin alcohol" },
  { slug: "limonadas", name: "Limonadas sin alcohol" },
  { slug: "malteadas", name: "Malteadas sin alcohol" },
  { slug: "batidos", name: "Batidos" },
  { slug: "frias-y-calientitas", name: "Frías y calientitas sin alcohol" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
export interface Variant {
  name: string;
  priceCents: number;
}
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  description: string;
  ingredients: string[];
  basePriceCents: number;
  variants: Variant[];
  portion?: string;
  image?: string;
  alt?: string;
  featured: boolean;
  sourcePage: number;
  displayOrder: number;
  availability: "por-confirmar";
  priceStatus: "referencia";
  options: string[];
}

export const pizzaExtras = [
  "Aceite de oliva",
  "Pesto",
  "Parmesano",
  "Peperoni",
  "Piña",
  "Salami",
  "Jamón",
  "Salchicha",
  "Arrachera",
  "Carne molida",
  "Pollo",
  "Carne de res",
  "Camarones",
  "Queso americano",
  "Panela",
  "Queso crema",
  "Chorizo",
  "Tocino",
  "Morrón",
  "Champiñones orgánicos",
  "Tomate uva",
  "Longaniza",
  "Aceituna negra",
  "Espinacas",
];
export const calzoneIngredients = [
  "Jamón",
  "Peperoni",
  "Salami",
  "Salchicha",
  "Carne molida",
  "Piña",
  "Pimiento morrón",
  "Aceituna negra",
  "Champiñones",
  "Jalapeños",
  "Tomate uva",
  "Cebolla",
];
export const sauces = [
  {
    name: "BBQ",
    spice: 1,
    description:
      "El sabor ahumado y dulce de un asado clásico. Reconocible y deliciosa.",
  },
  {
    name: "Diabla",
    spice: 2,
    description:
      "Picor puro. Hecha con chiles secos, notas de mantequilla y condimentos.",
  },
  {
    name: "Búfalo",
    spice: 1,
    description:
      "El sabor icónico de las alitas. Acidez perfecta, picor ligero.",
  },
  {
    name: "Mango habanero",
    spice: 3,
    description:
      "Un golpe tropical. Inicia con el dulzor intenso del mango y termina con el fuego del habanero.",
  },
  {
    name: "Chipotle",
    spice: 1,
    description: "Cremosas, enojonas pero sabrosas.",
  },
  {
    name: "Inframundo",
    spice: 3,
    description:
      "Una composición intensa de chiles secos y condimentos, finalizada con una nota ácidita de limón.",
  },
  {
    name: "Quixosis",
    spice: 0.5,
    description:
      "La más atrevida. Una mermelada de zarzamora especiada, ácida con un toque suave de picor, totalmente inesperada.",
  },
  {
    name: "Aguachile",
    spice: 1.5,
    description:
      "Bañadas en una salsa explosiva roja picosita. ¡El sabor cítrico de un aguachile con pepino, cebolla y limón!",
  },
  {
    name: "Costa brava",
    spice: 1.5,
    description: "Salsa botanera potente, con un golpe de sal y limón.",
  },
  {
    name: "Hulalá",
    spice: 0.5,
    description:
      "Una salsa roja con notas ácidas y condimentos, un toque especiado único de la casa. ¡100% Uh La La!",
  },
  {
    name: "Parmesano red",
    spice: 0.5,
    description:
      "Alitas bañadas en salsa a base de queso parmesano, ¡picositas!",
  },
  {
    name: "Parmesano ajo",
    spice: 1.5,
    description: "Alitas bañadas en salsa parmesano con un toque de ajo.",
  },
  {
    name: "Frutos rojos",
    spice: 1,
    description: "Alitas bañadas en una mezcla de frutos rojos, ¡picositas!",
  },
  {
    name: "Parmesano Ranch",
    spice: 1.5,
    description:
      "Doble cremosidad. El aderezo ranch que amas, potenciado con queso parmesano extra.",
  },
  {
    name: "Teriyaki",
    spice: 0,
    description:
      "Sabor oriental. Salsa de soya agridulce, notas de jengibre y ajonjolí.",
  },
];

type Details = Partial<
  Pick<Product, "description" | "portion" | "variants" | "featured" | "options">
>;
type Entry = [
  name: string,
  pesos: number,
  ingredientList: string,
  details?: Details,
];

function section(
  category: CategorySlug,
  sourcePage: number,
  entries: Entry[],
  defaults: Details = {},
): Product[] {
  return entries.map(([name, pesos, ingredientList, details], index) => {
    const {
      portion,
      description,
      variants = [],
      options = [],
      featured = false,
    } = { ...defaults, ...details };
    const normalized = name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, "");
    const slug = `${category}-${normalized}`;
    const ingredients = ingredientList ? ingredientList.split(", ") : [];
    return {
      id: slug,
      slug,
      name,
      category,
      ingredients,
      portion,
      featured,
      variants,
      options,
      description: description ?? (ingredientList ? ingredientList + "." : ""),
      basePriceCents: pesos * 100,
      sourcePage,
      displayOrder: index + 1,
      availability: "por-confirmar",
      priceStatus: "referencia",
    };
  });
}

const regularPizzaSizes: Variant[] = [
  { name: "Mediana", priceCents: 20900 },
  { name: "Grande", priceCents: 26900 },
  { name: "Extra grande", priceCents: 29900 },
];
const allPizzaSizes: Variant[] = [
  { name: "Mini", priceCents: 9800 },
  ...regularPizzaSizes,
];
function pizza(
  name: string,
  mini: boolean,
  ingredients: string,
  featured = false,
): Entry {
  return [
    name,
    mini ? 98 : 209,
    ingredients,
    { variants: mini ? allPizzaSizes : regularPizzaSizes, featured },
  ];
}
const pizzas = section(
  "pizzas",
  8,
  [
    pizza("Griega", false, "Fajitas de arrachera, peperoni, cebolla, jitomate"),
    pizza(
      "Americana",
      false,
      "Carne molida, queso americano, jalapeños, chorizo, tocino",
    ),
    pizza(
      "Vegetariana",
      true,
      "Piña, pimiento morrón, champiñones, aceituna negra",
    ),
    pizza("Carnes frías", true, "Peperoni, salchicha, tocino, jamón, chorizo"),
    pizza("Carnívora", true, "Carne molida, jalapeños"),
    pizza("Clásica", true, "Peperoni"),
    pizza("Mexicana", true, "Carne molida, jamón, chorizo, jalapeños"),
    pizza("Hawaiana", true, "Jamón, piña"),
    pizza(
      "Irlanda",
      false,
      "Longaniza, peperoni, tiritas de pollo empanizado bañadas en salsa parmesano red",
    ),
    pizza(
      "Patagonia",
      false,
      "Salchicha italiana, tomate uva, jalapeños, peperoni, finas hierbas",
    ),
    pizza(
      "Albania",
      false,
      "Salchicha italiana, salami, papa, tocino, finas hierbas",
    ),
    pizza(
      "Camerún",
      false,
      "Higos, tocino, queso de cabra, vinagre balsámico, salami, tomate uva",
    ),
    pizza(
      "Francia",
      false,
      "Papas a la francesa, queso americano, longaniza, tocino, aderezo de chipotle",
    ),
    pizza(
      "Singapur",
      false,
      "Peperoni, champiñón deshidratado, tomate cherry, manzana, arándano deshidratado, queso crema, mermelada de zarzamora",
    ),
    pizza(
      "Berlín",
      false,
      "Arrachera, tocino, panela, aguacate, jitomate, jalapeños, morrón",
    ),
    pizza(
      "Al pastor",
      false,
      "Carne al pastor con receta de la casa, piña, cebolla",
    ),
    pizza("Suiza", false, "Fajitas de pollo, salami, tocino, salsa BBQ"),
    pizza("Roma", true, "Peperoni, champiñones, morrón, aceituna negra", true),
    pizza(
      "Especial",
      true,
      "Jamón, peperoni, salchicha, chorizo, piña, morrón, champiñones",
    ),
    pizza(
      "Italiana",
      true,
      "Carne molida, peperoni, champiñones, morrón, aceituna negra",
    ),
    pizza(
      "Pizza Gouda & Pesto",
      false,
      "Queso asadero, tomate uva, queso gouda, champiñones orgánicos, pesto fresco, queso parmesano",
    ),
  ],
  { options: pizzaExtras },
);

const burgers = section(
  "burgers",
  7,
  [
    [
      "Kali Uchis",
      139,
      "Carne de res, tocino, pesto, aros de cebolla, queso de cabra, chile en aceite de oliva, aguacate, lechuga",
    ],
    [
      "Gollo",
      139,
      "Salmón marinado bañado en salsa diabla, aguacate, queso asadero, cebolla guisada, verdura fresca",
    ],
    [
      "Camarón",
      139,
      "Camarones a la plancha, aguacate, tocino, queso asadero, chile en aceite de oliva, cebolla guisada, verdura fresca",
    ],
    [
      "La Roma",
      129,
      "Doble carne de res, doble queso asadero, tocino, champiñones, cebolla guisada, verdura fresca",
      { featured: true },
    ],
    [
      "Chayito",
      129,
      "Carne de res, huevito a la plancha, panela, queso americano, aguacate, chile en aceite de oliva, cebolla guisada",
    ],
    [
      "La de Saúl",
      129,
      "Carne de res, fajitas de pollo a la plancha, tocino, salsa BBQ, cebolla guisada, verdura fresca",
    ],
    [
      "Romina",
      129,
      "Doble carne de res, peperoni, queso crema, aguacate, cebolla guisada, verdura fresca",
    ],
    [
      "La Lola",
      129,
      "Doble carne de res, queso asadero, queso americano, aguacate, cebolla guisada, verdura fresca",
    ],
    [
      "La Crazy",
      129,
      "Doble carne de res, aros de cebolla, aguacate, queso asadero, queso americano, miel, lechuga",
    ],
    [
      "La Cangreburger",
      129,
      "Carne de res, queso americano, pepinillos, salsa secreta, verdura fresca, ingrediente secreto",
    ],
    [
      "La Hawaiana",
      129,
      "Doble carne de res, piña asada, queso crema, cebolla guisada, verdura fresca",
    ],
    [
      "La BBQ",
      129,
      "Fajitas de arrachera, salsa BBQ, queso asadero, cebolla guisada, verdura fresca",
    ],
    ["La Clásica", 99, "Carne de res, queso americano, verdura fresca"],
    [
      "La Tenochtitlan",
      139,
      "Doble carne de res, queso americano, queso asadero, tocino, panela, chile serrano, cebolla guisada, aguacate, verdura fresca",
    ],
    [
      "Chicken Burger",
      109,
      "Tiritas de pollo a la plancha o empanizadas, queso asadero, verdura fresca",
      { options: ["A la plancha", "Empanizadas"] },
    ],
    [
      "Peggy Gou",
      139,
      "Doble carne de res, cebollita frita, jalapeños, tocino, queso asadero, queso americano, aderezo cremoso de pepinillos",
    ],
    [
      "Tomasa Burger",
      139,
      "Carne de res, boneless búfalo, cebollita frita, tocino, queso asadero, jitomate, lechuga",
    ],
  ],
  { portion: "Incluye papas a la francesa." },
);

const baguettes = section("baguettes", 6, [
  [
    "Italiano",
    123,
    "Carne de res, salsa especial, queso asadero, pepino, cebolla, jitomate, lechuga",
  ],
  [
    "Yerena",
    129,
    "Camarón a la mantequilla, carne de res, aguacate, queso asadero, cebolla guisada, verdura fresca",
  ],
  [
    "Carnes frías",
    116,
    "Peperoni, jamón, salchicha, tocino, salami, queso asadero, pepino, cebolla, jitomate, lechuga",
  ],
  [
    "Americano",
    123,
    "Fajitas de pollo a la plancha, queso asadero, pepino, cebolla, jitomate, lechuga",
  ],
  [
    "Vegetariano",
    116,
    "Panela a la plancha, queso asadero, pepino, cebolla, jitomate, lechuga",
  ],
  [
    "Crunch",
    116,
    "Fajitas de pollo empanizado, queso asadero, pepino, cebolla, jitomate, lechuga",
  ],
  [
    "Africano",
    129,
    "Fajitas de arrachera, queso asadero, pepino, cebolla, jitomate, lechuga",
  ],
  [
    "Adriss",
    129,
    "Fajitas de arrachera bañadas en salsa BBQ, aguacate, queso asadero, pepino, cebolla guisada, jitomate, lechuga",
  ],
  [
    "No tengo hambre",
    129,
    "Fajitas de pollo a la plancha, aderezo de chipotle, zanahoria, arándano, queso asadero, pepino, cebolla, jitomate, lechuga",
  ],
]);

const salads = section("ensaladas", 9, [
  [
    "La Musa",
    139,
    "Lechuga, panela, arándano deshidratado, almendra, jícama, fresa, manzana, crutón, tomate uva, zanahoria",
    { featured: true },
  ],
  [
    "La Lulú",
    139,
    "Lechuga, camarón, espinaca, arándano deshidratado, nuez, fresa, pepino, crutón, tomate uva, zanahoria",
  ],
  [
    "La Mika",
    139,
    "Lechuga, arrachera, aguacate, almendras, pepino, crutón, tomate uva, manzana, zanahoria",
  ],
  [
    "La Petunia",
    139,
    "Lechuga, pollo, almendras, fresa, pepino, crutón, espinaca, tomate uva, morrón, zanahoria",
  ],
  [
    "La Magnolia",
    139,
    "Lechuga, salmón, espinaca, aguacate, pepino, crutón, tomate uva, panela, zanahoria",
  ],
  [
    "Susy Q",
    139,
    "Lechuga, higos, durazno, nuez, queso de cabra, espinaca, tomate uva, panela, vinagre balsámico",
  ],
]);

const snacks = section("para-botanear", 4, [
  ["Patatas bravas", 114, "Papas, salsa picosita"],
  ["Patatas a la diabla", 114, "Papas, salsa diabla"],
  ["Patata (gajo)", 107, "", { portion: "300 g" }],
  ["Dedotes de queso", 130, "", { portion: "4 piezas" }],
  ["Aros de cebolla", 98, "", { portion: "10 piezas" }],
  ["Papa francesa", 94, "", { portion: "300 g" }],
  ["Nuggets de pollo", 105, ""],
  ["Papa tradicional", 81, ""],
  ["Salchichas a la BBQ", 107, "Salchichas a la mantequilla, salsa BBQ"],
  ["Salchichas a la diabla", 107, "Salchichas a la mantequilla, salsa diabla"],
  [
    "Salchibotana",
    91,
    "Salchichas naturales, salsa inglesa, chile de botella, sal, limón",
  ],
  [
    "Salchipapa",
    107,
    "Salchichas a la mantequilla, papas a la francesa, cátsup, crema",
  ],
  [
    "Tiritas de pollo",
    167,
    "Pollo",
    {
      description:
        "A la plancha o empanizadas, con salsa BBQ, diabla o búfalo.",
      options: [
        "A la plancha con BBQ",
        "A la plancha con diabla",
        "A la plancha con búfalo",
        "Empanizadas con BBQ",
        "Empanizadas con diabla",
        "Empanizadas con búfalo",
      ],
    },
  ],
]);

function beverageSizes(small: number, large: number): Variant[] {
  return [
    { name: "Chica", priceCents: small * 100 },
    { name: "Grande", priceCents: large * 100 },
  ];
}
const fresh = section("bebidas-fresh", 2, [
  ["Jugo de naranja", 48, "Naranja"],
  [
    "Naranja Signature",
    59,
    "Jugo de naranja",
    {
      description: "Jugo de naranja combinado con la fruta que elijas.",
      options: ["Maracuyá", "Mango", "Verde", "Fresa"],
    },
  ],
  ["Sodas italianas", 86, ""],
  ["Agua tónica", 46, ""],
  ["Boing", 42, ""],
  ["Aguas frescas", 46, "", { description: "Sabores de temporada." }],
  ["Naranjada", 40, "", { variants: beverageSizes(40, 59) }],
]);
const lemonades = section("limonadas", 2, [
  ["Limonada", 47, "", { variants: beverageSizes(47, 66) }],
  [
    "Maracuyá",
    67,
    "Agua mineral, infusión de maracuyá",
    { variants: beverageSizes(67, 92) },
  ],
  [
    "Frutos rojos",
    67,
    "Agua mineral, infusión de frutos rojos",
    { variants: beverageSizes(67, 92) },
  ],
  [
    "Mango",
    67,
    "Agua mineral, infusión de mango",
    { variants: beverageSizes(67, 92) },
  ],
  [
    "Manzana verde",
    67,
    "Agua mineral, infusión de manzana verde",
    { variants: beverageSizes(67, 92) },
  ],
]);
const shakes = section("malteadas", 4, [
  ["Chocolate", 83, "Helado de chocolate, leche"],
  ["Fresa", 83, "Helado de fresa, fresa natural, yogur natural"],
  ["Oreo", 83, "Helado de Oreo, galleta Oreo, leche"],
  ["Ferrero", 83, "Helado de chocolate, chocolate Ferrero, leche"],
  ["Nuez", 83, "", { description: "Malteada de nuez con helado y leche." }],
  [
    "Vainilla",
    83,
    "",
    { description: "Malteada de vainilla con helado y leche." },
  ],
]);
const smoothies = section("batidos", 4, [
  ["Monkey", 83, "Fresa, yogur, arándano, nuez, almendra, manzana, miel"],
  ["Maracuyá", 83, "Yogur natural, puré de maracuyá"],
  ["Frutos rojos", 83, "Yogur natural, puré de frutos rojos"],
  ["Mango", 83, "Yogur natural, puré de mango"],
  ["Blue berry", 83, "Mora azul, yogur natural, miel"],
]);
const coffee = section("frias-y-calientitas", 3, [
  [
    "Latte",
    78,
    "",
    { options: ["Vainilla", "Coco", "Avellana", "Caramelo", "Mazapán"] },
  ],
  ["Té", 44, ""],
  ["Espresso Americano", 45, ""],
  ["Chocolate", 55, ""],
  ["Moka Lechero", 54, "Espresso caliente, leche cremosa, chocolate"],
  [
    "Moka Cherry",
    78,
    "Espresso, chocolate, infusión de cereza, crema de leche",
  ],
]);

export const products: Product[] = [
  ...pizzas,
  ...burgers,
  ...section(
    "alitas-y-boneless",
    5,
    [
      [
        "Alitas",
        128,
        "",
        {
          description: "Elige la salsa para tus alitas.",
          portion: "450 g en crudo. De 5 a 8 piezas según su tamaño.",
        },
      ],
      [
        "Boneless",
        148,
        "",
        { description: "Elige la salsa para tus boneless.", portion: "300 g" },
      ],
    ],
    { options: sauces.map((sauce) => sauce.name) },
  ),
  ...snacks,
  ...baguettes,
  ...section("calzone", 9, [
    [
      "Armado a tu elección",
      98,
      "",
      {
        description: "Arma tu calzone con hasta cuatro ingredientes.",
        options: calzoneIngredients,
      },
    ],
  ]),
  ...salads,
  ...fresh,
  ...section("bebidas-fresh", 3, [
    ["Piñada", 70, "Jugo de piña, crema de coco, leche"],
  ]).map((product) => ({ ...product, displayOrder: fresh.length + 1 })),
  ...lemonades,
  ...shakes,
  ...smoothies,
  ...coffee,
];
