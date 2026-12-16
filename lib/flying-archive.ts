import { siteImage } from "@/lib/site-image";

export const archiveDocuments = {
  filmography: siteImage("archive/filmografia-original.webp"),
  history: siteImage("archive/trayectoria-mexico.webp"),
};

type LocalizedText = { es: string; en: string };
type Source = { label: string; url: string };
type CatalogEntry = { id: string; title: string; description?: LocalizedText; sources?: Source[] };
type Group = { id: string; title: LocalizedText; entries: CatalogEntry[] };
type Exhibit = {
  id: string;
  title: LocalizedText;
  meta: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imageCredit: LocalizedText;
  sources: Source[];
};

export const archivePress = {
  trionda: {
    name: "Gentleman MX", year: 2026,
    title: { es: "El Trionda ya vuela sobre México", en: "Trionda takes flight over Mexico" },
    url: "https://gentleman.com.mx/el-trionda-ya-vuela-sobre-mexico/",
    photo: "flying-pictures/archive/press/globo-trionda-adidas-mexico",
    alt: { es: "El globo Trionda en tierra con el balón de adidas en primer plano.", en: "The Trionda balloon on the ground with the adidas match ball in the foreground." },
    description: {
      es: "Flying Pictures de México operó el globo de adidas que llevó al cielo el diseño del Trionda, el balón oficial del Mundial de 2026.",
      en: "Flying Pictures de México operated the adidas balloon modelled on Trionda, the official match ball of the 2026 World Cup.",
    },
  },
  expansion: {
    name: "Expansión", year: 2007,
    title: { es: "La publicidad que viaja «por los aires»", en: "La publicidad que viaja «por los aires»" },
    url: "https://expansion.mx/negocios/2007/6/29/globos-impactan-publicidad",
  },
  guardian: {
    name: "The Guardian", year: 2015,
    title: { es: "Las pirámides mexicanas vistas desde un globo", en: "Mexican pyramids as seen from a hot air balloon" },
    url: "https://www.theguardian.com/world/gallery/2015/nov/17/flying-pictures-de-mexico-tourism-teotihuacan-in-pictures",
  },
  independent: {
    name: "The Independent", year: 2018,
    title: { es: "En globo sobre la antigua Ciudad del Sol", en: "Hot air ballooning over the ancient City of the Sun" },
    url: "https://www.independent.co.uk/travel/americas/mexico-teotihuacan-hot-air-balloon-ride-aztec-city-of-sun-a8449406.html",
  },
};

const hellerGallery = {
  meta: { es: "Himmelszeichen · André Heller", en: "Heavenly Signs · André Heller" },
  imageCredit: { es: "Imagen publicada en la galería de André Heller", en: "Image published in André Heller’s gallery" },
  sources: [{ label: "André Heller · Sculptures", url: "https://www.andreheller.com/en/works/skulpturen#galerie" }],
};

export const archiveExhibits: Exhibit[] = [
  {
    ...hellerGallery,
    id: "andre-heller-esculturas-cataratas-niagara",
    title: { es: "Dos esculturas sobre las cataratas del Niágara", en: "Two sculptures above Niagara Falls" },
    description: { es: "La doble página de Himmelszeichen muestra una figura oscura y otra roja con púas sobre la caída de agua. A la derecha aparecen el título y las escalas de la gira.", en: "This spread from Heavenly Signs shows a dark figure and a red, spiked one above the falls. The title and tour stops appear on the right." },
    image: siteImage("legado/andre-heller-esculturas-cataratas-niagara"),
    imageAlt: { es: "Dos esculturas suspendidas sobre las cataratas, en una doble página de fondo rojo.", en: "Two sculptures suspended above the falls on a red double-page spread." },
  },
  {
    ...hellerGallery,
    id: "andre-heller-escultura-roja-japon",
    title: { es: "Una escultura roja sobre la costa de Japón", en: "A red sculpture above the coast of Japan" },
    description: { es: "La escultura de púas multicolores flota junto a la costa. La vista aérea sigue la línea de la playa entre el bosque y el mar.", en: "A sculpture with multicoloured spikes floats by the coast. The aerial view follows the beach between the forest and the sea." },
    image: siteImage("legado/andre-heller-escultura-roja-japon"),
    imageAlt: { es: "Figura roja con un círculo amarillo y púas de colores sobre una playa japonesa.", en: "A red figure with a yellow circle and coloured spikes above a beach in Japan." },
  },
  {
    ...hellerGallery,
    id: "andre-heller-esculturas-aereas-nueva-york",
    title: { es: "Las esculturas en Nueva York", en: "The sculptures in New York" },
    description: { es: "En el centro del montaje, una escultura oscura aparece junto a la Estatua de la Libertad, con las Torres Gemelas al fondo. Las imágenes laterales muestran el inflado y otras figuras de la serie.", en: "At the centre of the montage, a dark sculpture appears beside the Statue of Liberty with the Twin Towers behind it. Images on either side show inflation and other figures from the series." },
    image: siteImage("legado/andre-heller-esculturas-aereas-nueva-york"),
    imageAlt: { es: "Montaje con la Estatua de la Libertad, una escultura negra en el cielo y fotografías de figuras de colores.", en: "Montage of the Statue of Liberty, a black sculpture in the sky and photographs of colourful figures." },
  },
  {
    id: "telcel",
    title: { es: "El globo de Telcel", en: "The Telcel balloon" },
    description: { es: "Flying Pictures de México operó el globo de Telcel. Noroeste documentó el vuelo de Odín Aragón Hager en Mazatlán en 2015.", en: "Flying Pictures de México operated the Telcel balloon. Noroeste documented Odín Aragón Hager’s flight in Mazatlán in 2015." },
    meta: { es: "México · Giras", en: "Mexico · Balloon tours" },
    image: siteImage("archive/telcel.webp"),
    imageCredit: { es: "Detalle de Jet News, noviembre de 2004.", en: "Detail from Jet News, November 2004." },
    imageAlt: { es: "El globo azul de Telcel sobre la línea de árboles, en un recorte de Jet News.", en: "The blue Telcel balloon above the trees in a Jet News clipping." },
    sources: [
      {
        label: "Noroeste",
        url: "https://www.noroeste.com.mx/buen-vivir/vuela-por-cielo-mazatleco-el-gigante-azul-de-telcel-KHNO359267"
      },
      {
        label: "Expansión",
        url: archivePress.expansion.url
      },
      {
        label: "Telcel",
        url: "https://www.facebook.com/Telcel/posts/nuestro-s%C3%ADmbolo-y-emblema-el-globo-de-telcellamejorred-ya-surca-el-cielo-de-guan/10156363007583692/?locale=es_LA"
      }
    ]
  },
  {
    id: "sean-byrne",
    title: { es: "Sean en Jet News", en: "Sean in Jet News" },
    description: { es: "Adriana Reyes entrevistó a Sean Byrne para la sección «Al vuelo». En la misma página aparecen el globo de Telcel y una fotografía de Sean en la canastilla.", en: "Adriana Reyes interviewed Sean Byrne for the “Al vuelo” section. The page features the Telcel balloon and a photograph of Sean in the basket." },
    meta: { es: "Noviembre de 2004", en: "November 2004" },
    image: siteImage("archive/jet-news.webp"),
    imageCredit: { es: "Jet News · 2004", en: "Jet News · 2004" },
    imageAlt: { es: "Página de Jet News con retrato de Sean Byrne y fotografías de sus globos.", en: "Jet News page with Sean Byrne’s portrait and balloon photographs." },
    sources: [
      {
        label: "Jet News · 2004",
        url: siteImage("archive/jet-news.webp")
      }
    ]
  },
  {
    id: "teotihuacan-the-guardian",
    title: { es: "Teotihuacán en The Guardian", en: "Teotihuacán in The Guardian" },
    description: { es: "El reportaje identifica a Sean Byrne, su trabajo en producción y los vuelos de Flying en el valle.", en: "The photo essay identifies Sean Byrne, his production work and Flying’s flights in the valley." },
    meta: { es: "2015 · Fotogalería", en: "2015 · Photo essay" },
    image: siteImage("archive/dawn.webp"),
    imageCredit: { es: "Imagen del valle del archivo de Flying Pictures.", en: "Valley image from the Flying Pictures archive." },
    imageAlt: { es: "Silueta de un globo al amanecer sobre el valle.", en: "Silhouette of a balloon above the valley at sunrise." },
    sources: [
      {
        label: "The Guardian",
        url: archivePress.guardian.url
      }
    ]
  },
  {
    id: "monarca-2003",
    title: { es: "El globo de la monarca", en: "The monarch balloon" },
    description: { es: "Flying organizó un festival en Michoacán para recibir la migración de la mariposa monarca.", en: "Flying organised a festival in Michoacán to welcome the monarch butterfly migration." },
    meta: { es: "Michoacán · 2003", en: "Michoacán · 2003" },
    image: siteImage("stories/monarch.webp"),
    imageCredit: { es: "Archivo Flying Pictures", en: "Flying Pictures archive" },
    imageAlt: { es: "Globo con la figura de una mariposa monarca en la envolvente.", en: "Balloon envelope bearing a monarch butterfly." },
    sources: []
  },
  {
    id: "globo-turquesa",
    title: { es: "Turquesa", en: "Turquesa" },
    description: { es: "La franja turquesa sobre la canastilla delata su nombre. Cameron Balloons lo fabricó en Bristol.", en: "The turquoise band above the basket gives its name away. Cameron Balloons built it in Bristol." },
    meta: { es: "Flota · Cameron Balloons", en: "Fleet · Cameron Balloons" },
    image: siteImage("archive/turquesa.webp"),
    imageCredit: { es: "Archivo Flying Pictures", en: "Flying Pictures archive" },
    imageAlt: { es: "La banda de color turquesa sobre la canastilla del globo.", en: "The band of turquoise above the balloon basket." },
    sources: []
  },
  {
    id: "globo-turco",
    title: { es: "Turco", en: "Turco" },
    description: { es: "Globo de Flying Pictures identificado por sus cuadros rojos y blancos.", en: "The Flying Pictures balloon with the red and white checkerboard pattern." },
    meta: { es: "Flota", en: "Fleet" },
    image: siteImage("archive/turco.webp"),
    imageCredit: { es: "Archivo Flying Pictures", en: "Flying Pictures archive" },
    imageAlt: { es: "Globo Turco, con patrón de cuadros rojos y blancos.", en: "Turco balloon with a red and white checkerboard pattern." },
    sources: []
  },
  {
    id: "primer-festival-leon",
    title: { es: "El primer festival de León", en: "León’s first balloon festival" },
    meta: { es: "León, Guanajuato · 2002", en: "León, Guanajuato · 2002" },
    description: { es: "En su dossier, Flying Pictures de México registra la organización del primer Festival Internacional de Globos en León en 2002. Seis años después, Sean dedicó Dreams and Realities a la edición de 2008.", en: "Flying Pictures de México’s dossier records its work organising León’s first international balloon festival in 2002. Six years later, Sean documented the 2008 edition in Dreams and Realities." },
    image: siteImage("archive/fig-leon-2002.jpg"),
    imageCredit: { es: "Archivo Flying Pictures", en: "Flying Pictures archive" },
    imageAlt: { es: "Globos de colores sobre el lago durante el primer festival de León en 2002.", en: "Colourful balloons over the lake during León’s first balloon festival in 2002." },
    sources: [{ label: "Dossier · Flying Pictures de México", url: archiveDocuments.history }]
  }
];

export const archiveDocumentaries: (CatalogEntry & { vimeoId?: string })[] = [
  {
    id: "campeonato-2011",
    vimeoId: "40742842",
    title: "El primer Campeonato de Globos en México",
    description: { es: "Registro del primer Campeonato de Globos en México, en 2011.", en: "A record of the first Mexican balloon championship, held in 2011." }
  },
  {
    id: "el-chimeco",
    vimeoId: "40671244",
    title: "El Chimeco – El último vuelo del XA-PRB",
    description: { es: "Sean Byrne documenta el último vuelo del XA-PRB, conocido como El Chimeco.", en: "Sean Byrne documents the final flight of XA-PRB, known as El Chimeco." }
  },
  {
    id: "globo-la-victoria",
    title: "Globo La Victoria",
    sources: [{ label: "Agencia MVT", url: "https://mvt.com.mx/exitoso-el-primer-vuelo-en-globo-aerostatico-en-el-paso-de-cortes/" }],
    description: { es: "El globo La Victoria cruza Paso de Cortés en el festejo de los cien años de la aviación en México.", en: "La Victoria crosses Paso de Cortés during the centenary celebrations for aviation in Mexico." }
  },
  {
    id: "dreams-and-realities",
    vimeoId: "41993152",
    title: "Dreams and Realities",
    sources: [{ label: "La Jornada", url: "https://www.jornada.com.mx/2008/11/15/index.php?article=a10n1esp&section=espectaculos" }],
    description: { es: "El Festival de Globos de León de 2008, documentado por Sean Byrne.", en: "The 2008 León balloon festival, documented by Sean Byrne." }
  }
];

const filmographySheet: Source[] = [{ label: "Flying Pictures de México", url: archiveDocuments.filmography }];

export const archiveGroups: Group[] = [
  {
    id: "filmaciones-internacionales",
    title: { es: "Filmaciones internacionales", en: "International film productions" },
    entries: [
      { id: "superman-iii", title: "Superman III" },
      { id: "indiana-jones-and-the-last-crusade", title: "Indiana Jones and the Last Crusade" },
      {
        id: "james-bond",
        title: "James Bond",
        sources: [
          {
            label: "The Guardian",
            url: archivePress.guardian.url
          }
        ],
        description: { es: "The Guardian menciona la colaboración de Sean Byrne en una producción de Bond en 2015.", en: "The Guardian reported Sean Byrne’s involvement in a Bond production in 2015." }
      },
      { id: "behind-enemy-lines", title: "Behind Enemy Lines", sources: filmographySheet },
      { id: "green-ice", title: "Green Ice" },
      { id: "ishtar", title: "Ishtar" },
      { id: "collateral-damage", title: "Collateral Damage", sources: filmographySheet },
      { id: "man-on-fire", title: "Man on Fire", sources: filmographySheet },
      { id: "la-leyenda-del-zorro", title: "La leyenda del Zorro", sources: filmographySheet }
    ]
  },
  {
    id: "documentales-internacionales",
    title: { es: "Documentales internacionales", en: "International documentaries" },
    entries: [
      { id: "spirits-of-the-jaguar", title: "Spirits of the Jaguar" },
      { id: "the-world-of-pyramids", title: "The World of Pyramids" },
      { id: "the-culto-of-frida-khalo", title: "The Cult of Frida Kahlo" },
      { id: "world-heritige-chichen-itza", title: "World Heritage · Chichén Itzá" },
      { id: "the-ultimate-guide-to-the-pyramids", title: "The Ultimate Guide to the Pyramids" },
      { id: "land-rover-g4-rally", title: "Land Rover G4 Rally" },
      { id: "marsupilani", title: "Marsupilani" }
    ]
  },
  {
    id: "television-internacional",
    title: { es: "Televisión internacional", en: "International television" },
    entries: [
      { id: "bbc-london", title: "BBC London" },
      { id: "bbc-bristol", title: "BBC Bristol" },
      { id: "bbc-scotland", title: "BBC Scotland" },
      { id: "discovery-channel", title: "Discovery Channel" },
      { id: "national-geographic", title: "National Geographic" },
      { id: "the-learning-channel", title: "The Learning Channel" },
      { id: "green-planet", title: "Green Planet" },
      { id: "tokyo-broad-casting", title: "Tokyo Broadcasting" },
      { id: "lion-television", title: "Lion Television" }
    ]
  },
  {
    id: "filmaciones-nacionales",
    title: { es: "Filmaciones nacionales", en: "Mexican productions" },
    entries: [
      { id: "kilometro-31", title: "Kilómetro 31", sources: filmographySheet },
      { id: "el-soldado-perez", title: "El Soldado Pérez", sources: filmographySheet },
      { id: "american-visa", title: "American Visa", sources: filmographySheet },
      { id: "world-rally-cars-leon", title: "World Rally Cars León" },
      { id: "nascar-hermanos-rodriguez", title: "Nascar Hermanos Rodríguez" }
    ]
  },
  {
    id: "telenovelas",
    title: { es: "Telenovelas", en: "Telenovelas" },
    entries: [
      { id: "la-fuerza-del-destino", title: "La fuerza del destino" },
      { id: "una-familia-con-suerte", title: "Una familia con suerte" },
      { id: "por-ella-soy-eva", title: "Por ella soy Eva" },
      { id: "un-refugio-para-el-amor", title: "Un refugio para el amor" }
    ]
  },
  {
    id: "television-nacional",
    title: { es: "Televisión nacional", en: "Mexican television" },
    entries: [
      { id: "tv-noticias-televisa", title: "TV Noticias / Televisa" },
      { id: "desafio-del-estado-de-mexico", title: "Desafío del Estado de México", sources: filmographySheet },
      { id: "canal-11", title: "Canal 11" },
      { id: "argos", title: "ARGOS" },
      { id: "tv-unam", title: "TV UNAM" }
    ]
  },
  {
    id: "documentales-de-sean-byrne",
    title: { es: "Documentales de Sean Byrne", en: "Documentaries by Sean Byrne" },
    entries: archiveDocumentaries
  }
];

type ArchiveRecording = { url: string; label: LocalizedText; poster?: string };

// Keep the original channel titles in both language editions of the archive.
function channelVideos(platform: "YouTube" | "Vimeo", entries: [videoId: string, title: string][]): ArchiveRecording[] {
  return entries.map(([id, title]) => ({
    url: platform === "Vimeo" ? `https://vimeo.com/${id}` : `https://www.youtube.com/watch?v=${id}`,
    label: { es: title, en: title },
  }));
}

export const archiveVideoGroups: { id: string; title: LocalizedText; videos: ArchiveRecording[] }[] = [
  {
    id: "sean-byrne-y-la-aviacion",
    title: { es: "Sean Byrne y la aviación", en: "Sean Byrne and aviation" },
    videos: [
      { url: "https://www.youtube.com/watch?v=oh46ufiIGv4",
        label: { es: "Sean Byrne y el globo de Telcel", en: "Sean Byrne and the Telcel balloon" } },
      { url: "https://www.youtube.com/watch?v=aqBd-3KXXUw",
        label: { es: "Imágenes de archivo", en: "Vintage footage" } },
      { url: "https://www.youtube.com/watch?v=U1rWlKXrF30",
        label: { es: "Entrevista · Segunda grabación", en: "Interview · Second recording" } },
      { url: "https://www.youtube.com/watch?v=G5UlWCH13Jo",
        label: { es: "Sean Byrne", en: "Sean Byrne" } },
      { url: "https://www.youtube.com/watch?v=VvoGKHQfisM",
        label: { es: "Cameron Balloons", en: "Cameron Balloons" } },
      ...channelVideos("YouTube", [
        ["J1yNKVBoVBE", "Cameron Balloons."],
        ["2b13yfmVZuo", "Flying Pictures de México"],
        ["hd10jGh_dBM", "Big and Ben"],
      ]),
    ],
  },
  {
    id: "voces-de-viajeros",
    title: { es: "Voces de viajeros", en: "Traveller accounts" },
    videos: [
      { url: "https://www.youtube.com/watch?v=jin5Z1xAHCI",
        label: { es: "El vuelo visto por un pasajero", en: "A passenger’s view of the flight" } },
      { url: "https://www.youtube.com/watch?v=_FV3cz8ahxk",
        label: { es: "¿Es seguro volar en globo?", en: "Is it safe to fly in a balloon?" } },
      { url: "https://www.youtube.com/watch?v=6wOAcPmBnAE",
        label: { es: "La recomendación de un viajero", en: "A traveller’s recommendation" } },
      { url: "https://www.youtube.com/watch?v=6D5fhzWSEFs",
        label: { es: "Una reseña de 10 sobre 10", en: "A traveller’s 10/10 review" } },
      { url: "https://youtu.be/NqWDjs3CxS0?si=vl3ciURGP1RYw_4z",
        label: { es: "La experiencia de vuelo en español", en: "A flight review in Spanish" } },
      { url: "https://www.youtube.com/watch?v=siXwzxop-2A",
        label: { es: "Reseña de un viajero", en: "A traveller’s flight review" } },
      ...channelVideos("YouTube", [
        ["wIuAlnBMf24", "Mi vuelo en Globo"],
        ["t88iOXG18S8", "Propuesta de matrimonio en globo aerostático."],
        ["figpcPfi9AQ", "Flying Pictures... comparte tu historia..!"],
        ["sktwcFhB5dE", "Flying Pictures Vuela en Globo"],
        ["To1c_G-tBwI", "Volar en Globo"],
        ["4MsLraZSCx8", "Flying Pictures de Mexico"],
      ]),
      ...channelVideos("Vimeo", [
        ["57701539", "Vuelo en Globo Aerostático."],
      ]),
    ],
  },
  {
    id: "grabaciones-y-campanas",
    title: { es: "Grabaciones y campañas", en: "Recordings and campaigns" },
    videos: [
      { url: "https://www.youtube.com/watch?v=8Ts3IDqNpjI",
        label: { es: "La Raza", en: "La Raza" } },
      { url: "https://youtu.be/lYOeg0sVRIo?si=ec35SIspKhprb93L",
        label: { es: "Grabación de la colección", en: "Recording from the collection" } },
      { url: "https://www.youtube.com/watch?v=zdcIfJkvFJA",
        label: { es: "André Heller", en: "André Heller" } },
      { url: "https://www.youtube.com/shorts/LjgcgCLWtE4",
        label: { es: "Alicia Keys · YouTube Shorts", en: "Alicia Keys · YouTube Shorts" } },
      { url: "https://www.youtube.com/watch?v=sEwsc7Q3M1Q",
        label: { es: "Video de la colección de Flying", en: "Video from the Flying collection" } },
      { url: "https://www.facebook.com/61581883021561/videos/comercial-telcel-del-a%C3%B1o-2002-empezaban-los-anuncios-con-el-globo-el-famoso-tema/3772624109713904/",
        poster: "archive/telcel.webp",
        label: { es: "El globo en un comercial de Telcel de 2002", en: "The balloon in a 2002 Telcel commercial" } },
      { url: "https://www.youtube.com/watch?v=OOeEkLq-z-Y",
        label: { es: "Grabación de archivo · OOeEkLq-z-Y", en: "Archive recording · OOeEkLq-z-Y" } },
      { url: "https://www.youtube.com/watch?v=owGp4lT9ipg",
        label: { es: "Grabación de archivo · owGp4lT9ipg", en: "Archive recording · owGp4lT9ipg" } },
      ...channelVideos("YouTube", [
        ["U0glKUb6jWA", "Filmación Aerea Demo Reel"],
        ["yy8SE6gFsTk", "Time lapse Helicoptero Bell 206 Flying Pictures de Mexico"],
        ["mvCcpmdIZ8s", "Flying Pictures de México"],
        ["eohHUrupbJ4", "Parametaphoriquement"],
        ["T4w8PNVjD-4", "Good Feelings"],
      ]),
      ...channelVideos("Vimeo", [
        ["46501332", "Sierra Tarahumara BBC"],
        ["42216551", "Ciudad de México."],
        ["72912971", "timelapsevimeo"],
        ["79917397", "Parametaphoriquement2"],
        ["48765166", "Good Feelings"],
        ["40607885", "Vuela con Nosotros."],
      ]),
    ],
  },
  {
    id: "flota-y-vuelos-en-globo",
    title: { es: "Flota y vuelos en globo", en: "The fleet and balloon flights" },
    videos: channelVideos("YouTube", [
      ["fzQ5dcCUYoc", "Mercurio"],
      ["bzJn7rILzBw", "Teotihuacan en globo"],
      ["Li_4NfoPtSM", "Hot Air Balloon Travel With Flying Pictures Mexico"],
      ["yfnWQmlF9Oc", "Sin Alas"],
      ["aMVG8m1cEvI", "Globos Aerostáticos en Teotihuacan"],
      ["Hg1ngaTyeLA", "Flying Pictures de México"],
      ["5jBjaJvxtVI", "Flying Picrures de Mexico."],
      ["Eax2UuWKS7s", "Vuela en Globo"],
      ["RVyZpjeSKlM", "Emerge."],
    ]),
  },
];

// The source document flags this video for editorial review. Keep its link in review previews.
export const archiveVideoUnderReview = "https://www.youtube.com/watch?v=vnGsT6InrwU";

export const archiveResources: ArchiveRecording[] = [
  { url: "https://raspberrymag.com/flying-pictures-la-experiencia-de-volar-en-globo/",
    label: { es: "Raspberry Magazine · La experiencia de volar en globo", en: "Raspberry Magazine · The balloon flight experience" } },
  { url: "https://x.com/aliciakeys/status/1658959554607038466",
    label: { es: "Alicia Keys en X", en: "Alicia Keys on X" } },
  { url: "https://www.instagram.com/p/CsXEvZxv23e/?img_index=10",
    label: { es: "Publicación en Instagram", en: "Instagram post" } },
  { url: "https://expansion.mx/expansion/2011/09/14/la-dama-del-aire",
    label: { es: "Expansión · La dama del aire", en: "Expansión · La dama del aire" } },
  { url: "https://www.youtube.com/@liondigitalmx",
    label: { es: "Lion Digital · Canal de YouTube", en: "Lion Digital · YouTube channel" } },
];
