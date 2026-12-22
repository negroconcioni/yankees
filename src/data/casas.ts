import type {LocalizedText} from "@/data/canchas";

export type CasaPhoto = {
  image: string;
  alt: LocalizedText;
};

export type Casa = {
  id: string;
  image: string;
  alt: LocalizedText;
  place: LocalizedText;
  name: LocalizedText;
  text: LocalizedText;
  meta: LocalizedText;
  amenities: LocalizedText[];
  gallery: CasaPhoto[];
};

export const casas: Casa[] = [
  {
    id: "alba",
    image: "/images/casa-alba-exterior.jpg",
    alt: {
      es: "Casa en Camino del Alba, sobre una loma con césped",
      en: "House in Camino del Alba, on a grassy rise",
    },
    place: {es: "Camino del Alba", en: "Camino del Alba"},
    name: {es: "La casa de la loma", en: "The house on the hill"},
    text: {
      es: "Barrio cerrado con vistas abiertas, un arroyo que lo atraviesa y amaneceres y atardeceres sobre las sierras. Acceso controlado con portón automático y cámaras.",
      en: "A gated community with open views, a creek running through it and sunrises and sunsets over the hills. Controlled access with an automatic gate and cameras.",
    },
    meta: {
      es: "Hasta 12 personas · 3 dormitorios · 3 baños · 6.000 m²",
      en: "Up to 12 guests · 3 bedrooms · 3 bathrooms · 6,000 m² lot",
    },
    amenities: [
      {es: "Pileta con borde infinito", en: "Infinity-edge pool"},
      {es: "Living, comedor y galería integrados", en: "Open-plan living, dining and porch"},
      {es: "Mesa para 10 personas y mesa de ping pong", en: "Table for 10 and a ping-pong table"},
      {es: "Fogonero para las noches", en: "Fire pit for the evenings"},
      {
        es: "5 km de camino interno para caminar, andar en bici o a caballo",
        en: "5 km of private trails for walking, biking or riding",
      },
    ],
    gallery: [
      {
        image: "/images/casa-alba-aerea.jpg",
        alt: {
          es: "Vista aérea de la casa de Camino del Alba con su pileta",
          en: "Aerial view of the Camino del Alba house and its pool",
        },
      },
      {
        image: "/images/casa-alba-living.jpg",
        alt: {
          es: "Living comedor de la casa de Camino del Alba",
          en: "Living and dining room at the Camino del Alba house",
        },
      },
      {
        image: "/images/casa-alba-galeria.jpg",
        alt: {es: "Galería con mesa de ping pong", en: "Porch with a ping-pong table"},
      },
      {
        image: "/images/casa-alba-pileta.jpg",
        alt: {
          es: "Pileta con arcoíris sobre el valle",
          en: "Pool with a rainbow over the valley",
        },
      },
    ],
  },
  {
    id: "buen-aire",
    image: "/images/casa-buenaire-exterior.jpg",
    alt: {es: "Casa de piedra en El Buen Aire", en: "Stone house at El Buen Aire"},
    place: {es: "El Buen Aire", en: "El Buen Aire"},
    name: {es: "La casa de piedra", en: "The stone house"},
    text: {
      es: "Pueblo de montaña privado de 58 lotes, con 8 hectáreas de espacios verdes, laguna privada y arroyo. Sobre la ruta E‑53, a 2 km del pavimento.",
      en: "A private mountain village of 58 lots, with 8 hectares of green space, a private lake and a creek. On route E‑53, 2 km off the paved road.",
    },
    meta: {
      es: "Hasta 8 personas · 3 dormitorios · 3 baños · 5.000 m²",
      en: "Up to 8 guests · 3 bedrooms · 3 bathrooms · 5,000 m² lot",
    },
    amenities: [
      {es: "Pileta con borde infinito", en: "Infinity-edge pool"},
      {es: "Galería con un asador grande", en: "Porch with a large grill"},
      {
        es: "Living, comedor y galería integrados, con hogar a leña",
        en: "Open-plan living, dining and porch, with a wood stove",
      },
      {es: "Mesa para 10 personas", en: "Table for 10"},
      {
        es: "5 km de camino interno para caminar, andar en bici o a caballo",
        en: "5 km of private trails for walking, biking or riding",
      },
    ],
    gallery: [
      {
        image: "/images/casa-buenaire-galeria.jpg",
        alt: {
          es: "Galería con mesa de madera y la pileta",
          en: "Porch with a wooden table and the pool",
        },
      },
      {
        image: "/images/casa-buenaire-living.jpg",
        alt: {
          es: "Living con hogar a leña en El Buen Aire",
          en: "Living room with a wood stove at El Buen Aire",
        },
      },
      {
        image: "/images/casa-buenaire-comedor.jpg",
        alt: {
          es: "Comedor con vista al jardín en El Buen Aire",
          en: "Dining room looking onto the garden at El Buen Aire",
        },
      },
      {
        image: "/images/casa-buenaire-pileta.jpg",
        alt: {
          es: "Pileta de borde infinito al atardecer",
          en: "Infinity-edge pool at sunset",
        },
      },
    ],
  },
];
