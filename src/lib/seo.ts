export const SITE_URL = "https://www.termosoliberia.es";
export const OG_IMAGE_URL = `${SITE_URL}/logo-carre.png`;

/** Canonical link + og:url for a route path such as "/" or "/aviso-legal". */
export function canonicalLinks(path: string) {
  return [{ rel: "canonical", href: `${SITE_URL}${path}` }];
}

export function ogUrlMeta(path: string) {
  return { property: "og:url", content: `${SITE_URL}${path}` };
}

export function jsonLdScript(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

export const BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Termosol Iberia S.L.",
  url: SITE_URL,
  logo: OG_IMAGE_URL,
  image: OG_IMAGE_URL,
  email: "contacto@termosoliberia.es",
  telephone: "+34 930 414 220",
  description:
    "Aislamiento insuflado de desvanes y buhardillas no habitables en viviendas de Castilla y León, financiado con Certificados de Ahorro Energético (CAE).",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Castilla y León",
  },
  sameAs: ["https://www.instagram.com/termosoliberia/"],
};
