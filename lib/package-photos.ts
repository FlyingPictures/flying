import type { ProductSlug } from "./commercial-config";
import { ENRIQUE_PHOTOS as selected } from "./enrique-photos";
import { galleryCaptions } from "./gallery-captions";
import { IMAGES } from "./images";
import { REVIEW_PHOTOS as approved } from "./review-photos";

const previous = IMAGES.product.gallery;

export const packageCovers: Record<ProductSlug, string> = {
  classic: selected.essential,
  transport: selected.pyramids,
  journey: selected.traveler,
  celebration: selected.celebration,
  private: previous.private[0],
  charter: selected.charter,
  vip: selected.vip,
  open: previous.open[0],
  corporate: previous.corporate[0],
};

type Photo = { publicId: string; caption: { es: string; en: string } };

function photo(publicId: string, es: string, en: string): Photo {
  return { publicId, caption: { es, en } };
}

// Index by the numbered slot in Enrique's review. Unfilled gallery slots retain
// their existing photos and their original, descriptive captions.
const reviewedGallery: Partial<Record<ProductSlug, Record<number, Photo>>> = {
  classic: {
    1: photo(selected.essential, "Vuelo Esencial sobre Teotihuacán", "Essential Flight over Teotihuacán"),
    2: photo(selected.takeoff, "El despegue de Flying", "A Flying Pictures balloon takes off"),
    3: photo(approved.b1629, "Brindis al aterrizar", "A toast after landing"),
    4: photo(approved["certificate-group"], "El recuerdo que te llevas", "Flight certificates to take home"),
  },
  transport: {
    1: photo(selected.pyramids, "Las pirámides desde el aire", "The pyramids from the air"),
    2: photo(approved["ground-visit"], "Entrada a la zona arqueológica", "Visiting the archaeological site"),
    3: photo(approved.b3065, "Traslado redondo compartido", "Shared round-trip transport"),
    4: photo(approved["buffet-frame"], "Desayuno completo", "The breakfast buffet"),
  },
  journey: {
    3: photo(selected.archaeologicalSite, "El sitio que después se recorre a pie", "The archaeological site you’ll explore on foot"),
  },
  celebration: {
    1: photo(approved.n1049, "La ocasión", "A proposal beside the balloon"),
    2: photo(approved.n374, "Entrega del ramo", "Presenting the bouquet"),
    3: photo(selected.cake, "El pastel de cumpleaños", "The birthday cake"),
    4: photo(selected.mariachi, "Mañanitas", "Las Mañanitas birthday serenade"),
  },
  private: {
    1: photo(selected.privateBasket, "La canastilla para tu grupo", "A basket just for your group"),
    2: photo(selected.coupleToast, "El brindis de la pareja", "A toast for two"),
  },
  charter: {
    2: photo(approved.pilot, "El vuelo de tu grupo", "Your group’s private flight"),
    4: photo(selected.snacks, "Servicio de mesero y canapés", "Waiter service and canapés"),
  },
  vip: {
    1: photo(approved["cave-group"], "El recorrido en la cueva", "Exploring the cave"),
    2: photo(approved["pilot-dawn"], "Vuelo privado en las primeras horas del día", "Private flight in the early morning"),
    3: photo(selected.toast, "El brindis al aire libre", "A toast in the open air"),
  },
};

export function getPackageGallery(slug: ProductSlug): Photo[] {
  return previous[slug].map((publicId, index) =>
    reviewedGallery[slug]?.[index + 1] ?? { publicId, caption: galleryCaptions[publicId] }
  );
}

// A missing step photo is rendered as a numbered marker. Photos from a product
// gallery may describe a different service, even at the same numbered position.
const itineraryPhotos: Partial<Record<ProductSlug, readonly (string | null)[]>> = {
  classic: [approved.n958, approved.n1104, selected.sharedFlight, approved["shared-toast"], approved["certificate-group"]],
  transport: [approved.b2304, approved.b2789, selected.sharedFlight, approved.b2716, approved.b1201, approved["buffet-frame"], approved["ground-visit"]],
  journey: [
    approved.n963, approved.b2414, selected.sharedFlight, approved.b3118, approved.n637,
    approved["buffet-frame"], approved["ground-visit"],
  ],
  celebration: [approved.n1151, approved.b2827, approved.b2365, approved.b2664, approved.n1051, approved["buffet-frame"]],
  private: [approved.n959, approved.boarding, selected.privateBasket, selected.toast, approved.n1014, approved["buffet-frame"]],
  charter: [
    null, // Awaiting a photo of the private pickup and concierge.
    approved.n963,
    selected.charter,
    selected.snacks,
    approved["ground-visit"],
  ],
  vip: [
    approved.n963,
    approved.n365,
    approved["pilot-dawn"],
    selected.toast,
    approved["certificate-group"],
    approved["ground-visit"],
    null, // Awaiting a photo of the bilingual guide during the visit.
    approved["cave-group"],
  ],
};

export function getItineraryPhoto(slug: ProductSlug, stepIndex: number): string | undefined {
  if (slug === "corporate" || slug === "open") {
    const images = previous[slug];
    return images[stepIndex % images.length];
  }
  return itineraryPhotos[slug]?.[stepIndex] ?? undefined;
}
