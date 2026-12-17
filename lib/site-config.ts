import { siteImage } from "./site-image";

export const SITE_URL = "https://flyingpictures.mx";

export const CAMERON_BALLOONS_URL = "https://www.cameronballoons.co.uk/";

export const SITE_NAME = "Flying Pictures México";

export const SITE_CONTACT = {
  phone: "+525580251057",
  phoneDigits: "525580251057",
  display: "(+52) 55 8025-1057",
  email: "ventas@flyingpictures.mx",
  whatsappPhone: "+525510484758",
  whatsapp: "https://wa.me/525510484758",
  whatsappDisplay: "(+52) 55 1048-4758",
  whatsappEmail: "volamoscontigo@flyingpictures.mx",
} as const;

export const SITE_SERVICE_PHONES = {
  globoport: {
    phone: "+525574971275",
    display: "(+52) 55 7497-1275",
  },
  office: {
    phone: "+525553983167",
    display: "(+52) 55 5398-3167",
  },
} as const;

export const SITE_LOCATION = {
  latitude: 19.6923323,
  longitude: -98.8244167,
  googleMaps:
    "https://www.google.com/maps/dir/?api=1&destination=19.6923323,-98.8244167",
  waze: "https://waze.com/ul?ll=19.6923323,-98.8244167&navigate=yes",
  embed:
    "https://www.google.com/maps?q=19.6923323,-98.8244167&z=15&output=embed",
} as const;

export const SITE_SOCIALS = [
  "https://www.facebook.com/flyingpicturesmexico",
  "https://www.instagram.com/flyingpictures_mexico",
] as const;

export const SITE_LOGO_URL = siteImage("favicon.svg");

export function localizedUrl(locale: string, path = "") {
  const normalizedPath = path && !path.startsWith("/") ? `/${path}` : path;
  return `${SITE_URL}/${locale}${normalizedPath}`;
}

export const CONTACT_LINES = [
  {
    display: SITE_CONTACT.whatsappDisplay,
    phone: SITE_CONTACT.whatsappPhone,
    whatsapp: SITE_CONTACT.whatsapp,
    email: SITE_CONTACT.whatsappEmail,
  },
  {
    display: SITE_CONTACT.display,
    phone: SITE_CONTACT.phone,
    whatsapp: `https://wa.me/${SITE_CONTACT.phoneDigits}`,
    email: SITE_CONTACT.email,
  },
] as const;

export const SALES_CONTACTS = [
  {
    name: "Tere",
    phone: SITE_CONTACT.phone,
    display: SITE_CONTACT.display,
    whatsapp: `https://wa.me/${SITE_CONTACT.phoneDigits}`,
    photoSrc: null as string | null,
  },
  {
    name: "Vero",
    phone: SITE_CONTACT.whatsappPhone,
    display: SITE_CONTACT.whatsappDisplay,
    whatsapp: SITE_CONTACT.whatsapp,
    photoSrc: null as string | null,
  },
] as const;
