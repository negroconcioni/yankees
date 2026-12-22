import type {LocalizedText} from "@/data/canchas";

export type ExtraInterest = "a-medida" | "extension" | "pesca";

export type ExtraCard = {
  id: string;
  title: LocalizedText;
  text: LocalizedText;
};

export type ExtraPhotoCard = ExtraCard & {
  image: string;
  alt: LocalizedText;
  credit: string;
  meta: LocalizedText;
};

export const extraHills: ExtraCard[] = [
  {
    id: "trekking",
    title: {es: "Trekking", en: "Hiking"},
    text: {
      es: "Caminatas por las Sierras Chicas, de medio día o día completo, según tu ritmo.",
      en: "Half-day or full-day hikes in the Sierras Chicas, at your pace.",
    },
  },
  {
    id: "bicicleta",
    title: {es: "Bicicleta", en: "Cycling"},
    text: {
      es: "Recorridos en bici por caminos rurales y senderos de montaña.",
      en: "Bike rides along country roads and mountain trails.",
    },
  },
  {
    id: "paseos",
    title: {es: "Paseos por la zona", en: "Local outings"},
    text: {
      es: "Estancias jesuíticas, cascadas y pueblos de montaña.",
      en: "Jesuit estancias, waterfalls and mountain towns.",
    },
  },
];

export const extraDestinations: ExtraPhotoCard[] = [
  {
    id: "buenos-aires",
    image: "/images/destino-buenos-aires.jpg",
    alt: {
      es: "Skyline de Buenos Aires al atardecer",
      en: "Buenos Aires skyline at sunset",
    },
    credit: "Michelle Maria · CC BY 3.0 · Wikimedia Commons",
    meta: {
      es: "A poco más de una hora de vuelo",
      en: "Just over an hour's flight",
    },
    title: {es: "Buenos Aires", en: "Buenos Aires"},
    text: {
      es: "Tango, gastronomía, arquitectura y la vida de la ciudad.",
      en: "Tango, food, architecture and city life.",
    },
  },
  {
    id: "iguazu",
    image: "/images/destino-iguazu.jpg",
    alt: {
      es: "Garganta del Diablo, Cataratas del Iguazú",
      en: "Devil's Throat, Iguazú Falls",
    },
    credit: "Falk2 · CC BY-SA 4.0 · Wikimedia Commons",
    meta: {es: "Misiones", en: "Misiones"},
    title: {es: "Cataratas del Iguazú", en: "Iguazú Falls"},
    text: {
      es: "Uno de los saltos de agua más impresionantes del mundo, en plena selva.",
      en: "One of the world's most spectacular waterfalls, deep in the jungle.",
    },
  },
  {
    id: "mendoza",
    image: "/images/destino-mendoza.jpg",
    alt: {
      es: "Bodega en el Valle de Uco con la cordillera de fondo",
      en: "Winery in the Uco Valley with the Andes behind",
    },
    credit: "Bormidayanzon · CC BY-SA 4.0 · Wikimedia Commons",
    meta: {
      es: "Al pie de la cordillera",
      en: "At the foot of the Andes",
    },
    title: {es: "Mendoza", en: "Mendoza"},
    text: {
      es: "Bodegas, Malbec y la cordillera de los Andes de fondo.",
      en: "Wineries, Malbec and the Andes as a backdrop.",
    },
  },
  {
    id: "patagonia",
    image: "/images/destino-patagonia.jpg",
    alt: {
      es: "Glaciar Perito Moreno",
      en: "Perito Moreno glacier",
    },
    credit: "Luca Galuzzi · CC BY-SA 2.5 · Wikimedia Commons",
    meta: {
      es: "Bariloche · El Calafate",
      en: "Bariloche · El Calafate",
    },
    title: {es: "Patagonia", en: "Patagonia"},
    text: {
      es: "Lagos y cordillera en Bariloche, o los glaciares de El Calafate.",
      en: "Lakes and mountains around Bariloche, or the glaciers of El Calafate.",
    },
  },
];

export const extraFishing: ExtraPhotoCard[] = [
  {
    id: "dorado",
    image: "/images/pesca-dorado.jpg",
    alt: {
      es: "Dorado saltando fuera del agua, enganchado en la línea",
      en: "Golden dorado jumping out of the water, hooked on the line",
    },
    credit: "melaniae.trapani · CC BY 2.0 · Wikimedia Commons",
    meta: {es: "Litoral", en: "Northeast Argentina"},
    title: {es: "Dorados en el Paraná", en: "Golden dorado on the Paraná"},
    text: {
      es: "Pesca con mosca del dorado en el Paraná y otros ríos del norte argentino.",
      en: "Fly fishing for golden dorado on the Paraná and other rivers of northern Argentina.",
    },
  },
  {
    id: "trucha",
    image: "/images/pesca-trucha.jpg",
    alt: {
      es: "Pescador con mosca sosteniendo una trucha sobre el copo",
      en: "Fly fisher holding a trout over the net",
    },
    credit: "Matthew McBrayer · Unsplash",
    meta: {es: "Patagonia", en: "Patagonia"},
    title: {es: "Truchas en la Patagonia", en: "Trout in Patagonia"},
    text: {
      es: "Pesca con mosca en ríos y lagos de la cordillera.",
      en: "Fly fishing in the rivers and lakes of the Andes.",
    },
  },
];
