import type {LocalizedText} from "@/data/canchas";

export type PaqueteExtra = {
  label: LocalizedText;
  meta: LocalizedText;
};

export type Paquete = {
  id: "7" | "10";
  days: 7 | 10;
  image: string;
  alt: LocalizedText;
  name: LocalizedText;
  nights: LocalizedText;
  description: LocalizedText;
  extras: PaqueteExtra[];
};

export const incluidos: LocalizedText[] = [
  {es: "Vuelo de ida y vuelta", en: "Round-trip flight"},
  {es: "Alojamiento", en: "Lodging"},
  {es: "Traslados", en: "Transfers"},
  {es: "Desayuno o brunch", en: "Breakfast or brunch"},
  {es: "Almuerzos y cenas", en: "Lunches and dinners"},
  {es: "Cabalgata", en: "Trail ride"},
  {es: "Clase de polo y partido", en: "Polo lesson and match"},
  {es: "Bodega Terra Camiare + almuerzo", en: "Terra Camiare winery + lunch"},
  {es: "Cena en La Torgnole", en: "Dinner at La Torgnole"},
];

export const paquetes: Paquete[] = [
  {
    id: "7",
    days: 7,
    image: "/images/polo-jugador.jpg",
    alt: {
      es: "Jugador de polo con las sierras detrás",
      en: "Polo player with the hills behind",
    },
    name: {es: "7 días", en: "7 days"},
    nights: {es: "6 noches", en: "6 nights"},
    description: {
      es: "El viaje para conocer todo: un día de golf, polo, cabalgata, bodega y las mejores mesas de la zona.",
      en: "The trip to try it all: a day of golf, polo, a trail ride, a winery and the best tables in the area.",
    },
    extras: [
      {
        label: {es: "Golf + almuerzo en el club", en: "Golf + lunch at the club"},
        meta: {es: "1 día", en: "1 day"},
      },
    ],
  },
  {
    id: "10",
    days: 10,
    image: "/images/golf-el-terron-green.jpg",
    alt: {
      es: "Green de El Terrón entre árboles",
      en: "El Terrón green among the trees",
    },
    name: {es: "10 días", en: "10 days"},
    nights: {es: "9 noches", en: "9 nights"},
    description: {
      es: "Más tiempo en las sierras: dos días de golf, todo lo del viaje de 7 días y un asado al aire libre.",
      en: "More time in the hills: two days of golf, everything in the 7-day trip, and an open-air asado.",
    },
    extras: [
      {
        label: {es: "Golf + almuerzo en el club", en: "Golf + lunch at the club"},
        meta: {es: "2 días", en: "2 days"},
      },
      {
        label: {es: "Asado al aire libre", en: "Open-air asado"},
        meta: {es: "solo en 10 días", en: "10-day only"},
      },
    ],
  },
];
