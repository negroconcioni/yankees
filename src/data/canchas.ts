import type {Locale} from "@/i18n/routing";

export type LocalizedText = Record<Locale, string>;

export type Cancha = {
  id: string;
  image: string;
  alt: LocalizedText;
  meta: LocalizedText;
  name: LocalizedText;
  text: LocalizedText;
};

export const canchas: Cancha[] = [
  {
    id: "la-paz",
    image: "/images/golf-la-paz.jpg",
    alt: {
      es: "Vista aérea de La Paz Golf",
      en: "Aerial view of La Paz Golf",
    },
    meta: {
      es: "18 hoyos · Ascochinga",
      en: "18 holes · Ascochinga",
    },
    name: {
      es: "La Paz Golf",
      en: "La Paz Golf",
    },
    text: {
      es: "En la Estancia La Paz, fundada en 1830, entre parques de Carlos Thays, lagunas y árboles centenarios.",
      en: "At Estancia La Paz, founded in 1830, among Carlos Thays gardens, lakes and old trees.",
    },
  },
  {
    id: "el-terron",
    image: "/images/golf-el-terron.jpg",
    alt: {
      es: "Hoyo de El Terrón con bunkers",
      en: "A hole at El Terrón with bunkers",
    },
    meta: {
      es: "18 hoyos",
      en: "18 holes",
    },
    name: {
      es: "El Terrón",
      en: "El Terrón",
    },
    text: {
      es: "Diseño técnico, bunkers profundos y greens rápidos. El desafío de la semana.",
      en: "A technical design, deep bunkers and quick greens. The week's big test.",
    },
  },
  {
    id: "ascochinga",
    image: "/images/golf-ascochinga.jpg",
    alt: {
      es: "Casona de Ascochinga",
      en: "The manor at Ascochinga",
    },
    meta: {
      es: "18 hoyos · Ascochinga",
      en: "18 holes · Ascochinga",
    },
    name: {
      es: "Ascochinga Golf",
      en: "Ascochinga Golf",
    },
    text: {
      es: "Nueve hoyos de estilo inglés de 1931 y nueve de 1997, entre quebradas, monte serrano y arroyos.",
      en: "Nine English-style holes from 1931 and nine from 1997, among ravines, hill scrub and creeks.",
    },
  },
  {
    id: "villa-allende",
    image: "/images/golf-villa-allende-club.jpg",
    alt: {
      es: "Casa club de Villa Allende Golf",
      en: "Clubhouse at Villa Allende Golf",
    },
    meta: {
      es: "18 hoyos",
      en: "18 holes",
    },
    name: {
      es: "Villa Allende",
      en: "Villa Allende",
    },
    text: {
      es: "Tradicional, con mucha historia en el golf argentino. Greens chicos y precisión.",
      en: "Traditional, with deep roots in Argentine golf. Small greens, precision rewarded.",
    },
  },
  {
    id: "potrerillo",
    image: "/images/golf-potrerillo.jpg",
    alt: {
      es: "Terraza con vista a la cancha de Potrerillo de Larreta",
      en: "Terrace looking over the course at Potrerillo de Larreta",
    },
    meta: {
      es: "18 hoyos · par 72 · Alta Gracia",
      en: "18 holes · par 72 · Alta Gracia",
    },
    name: {
      es: "Potrerillo de Larreta",
      en: "Potrerillo de Larreta",
    },
    text: {
      es: "Una de las canchas más reconocidas del país, con la terraza mirando a las sierras.",
      en: "One of the country's most acclaimed courses, with a terrace facing the hills.",
    },
  },
];
