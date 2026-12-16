import { archiveExhibits } from "@/lib/flying-archive";
import { photoArchiveExhibits } from "@/lib/photo-archive";

export const archivePath = "/safety-heritage/archive";
export const archiveMarkdownPath = `${archivePath}/fichas.md`;
export const archiveCover = archiveExhibits.find(piece => piece.id === "sean-byrne")!;
export const archiveGallery = [
  ...photoArchiveExhibits,
  ...archiveExhibits.filter(piece => piece !== archiveCover),
];

export function archiveRecordPath(id: string) {
  return `${archivePath}/foto/${id}`;
}

const collections = [
  {
    id: "historia-y-flota",
    title: { es: "Flying Pictures y su flota", en: "Flying Pictures and its fleet" },
    pieces: [
      "flying-pictures-de-mexico-folleto-globos", "sean-byrne", "flying-pictures-cartel-globos-publicitarios",
      "flying-pictures-publicidad-a-great-outlook", "flying-pictures-news-at-ten-unipart",
      "globo-turquesa", "globo-turco", "teotihuacan-the-guardian",
      "flying-pictures-tarjeta-navidad", "sean-byrne-transports-of-delight",
    ],
  },
  {
    id: "gira-telcel",
    title: { es: "La gira del globo Telcel", en: "The Telcel balloon tour" },
    pieces: [
      "telcel", "globo-telcel-arco-leon-portada", "el-heraldo-globo-telcel-calzada-heroes-leon",
      "globo-telcel-feria-san-marcos-aguascalientes", "ideas-telcel-el-heraldo-villahermosa",
      "globo-telcel-visita-reportaje-fotografico", "telcel-gira-recorte-finanzas-2005",
    ],
  },
  {
    id: "festivales-mexico",
    title: { es: "Festivales de México", en: "Festivals in Mexico" },
    pieces: [
      "primer-festival-leon", "monarca-2003", "chihuahua-inicia-la-fiesta-con-25-globos",
      "chihuahua-hoy-inicia-aventura", "el-heraldo-chihuahua-fiesta-del-globo-2010", "chihuahua-fiesta-del-globo-asistentes",
    ],
  },
  {
    id: "bolivia-india",
    title: { es: "Encuentros en Bolivia e India", en: "Balloon gatherings in Bolivia and India" },
    pieces: [
      "la-razon-globos-salar-de-uyuni-2004", "el-diario-salar-de-uyuni-2004", "festival-globos-tiwanaku",
      "rajasthan-international-hot-air-ballooning-fiesta-2006", "jaipur-programa-festival-globos-2006",
      "rajasthan-patrika-globos-iluminados", "rajasthan-patrika-escenario-jaipur",
    ],
  },
  {
    id: "festo",
    title: { es: "El globo invertido de Festo", en: "Festo’s upside-down balloon" },
    pieces: [
      "globo-festo-invertido-y-sombra", "globos-festo-y-automoviles", "globo-festo-exhibicion-estado-de-mexico",
      "reforma-un-paseo-de-cabeza", "globo-invertido-parque-xochitla",
    ],
  },
  {
    id: "esculturas-voladoras",
    title: { es: "Esculturas voladoras", en: "Flying sculptures" },
    pieces: [
      "andre-heller-esculturas-cataratas-niagara", "andre-heller-escultura-roja-japon", "andre-heller-esculturas-aereas-nueva-york",
      "andre-heller-himmelszeichen-flying-sculptures", "sean-byrne-prensa-esculturas-voladoras", "wonder-works-esculturas-inflables",
      "escultura-aerea-luna-sobre-campos", "esculturas-voladoras-luna-y-figura-roja", "escultura-lunar-inflado-pagina-70",
      "escultura-amarilla-rostro-y-quemador", "esculturas-voladoras-doble-pagina",
    ],
  },
  {
    id: "torre-mayor",
    title: { es: "El salto de la Torre Mayor", en: "The Torre Mayor jump" },
    pieces: ["milenio-salto-mayor-felix-baumgartner", "excelsior-salto-felix-baumgartner"],
  },
];

const records = new Map([archiveCover, ...archiveGallery].map(piece => [piece.id, piece]));

export const archiveAlbums = collections.map(collection => ({
  id: collection.id,
  title: collection.title,
  pieces: collection.pieces.map(id => {
    const piece = records.get(id);
    if (!piece) throw new Error(`Unknown archive photograph: ${id}`);
    return piece;
  }),
}));

export function albumForPiece(id: string) {
  const album = archiveAlbums.find(group => group.pieces.some(piece => piece.id === id));
  if (!album) throw new Error(`Missing archive album for ${id}`);
  return album;
}
