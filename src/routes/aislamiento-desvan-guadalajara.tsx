import { createFileRoute } from "@tanstack/react-router";
import { ProvincePage } from "@/components/ProvincePage";
import { PROVINCES, provinceTitle } from "@/lib/provinces";
import { BUSINESS_JSON_LD, canonicalLinks, jsonLdScript, ogUrlMeta } from "@/lib/seo";

const province = PROVINCES.guadalajara;
const PATH = "/" + province.slug;
const TITLE = provinceTitle(province.name);
const DESCRIPTION = `Aislamiento insuflado de desvanes y buhardillas en ${province.name}, en un día y financiado con Certificados de Ahorro Energético (CAE). Estudio gratuito.`;

export const Route = createFileRoute("/aislamiento-desvan-guadalajara")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      ogUrlMeta(PATH),
    ],
    links: canonicalLinks(PATH),
    scripts: [
      jsonLdScript({
        ...BUSINESS_JSON_LD,
        areaServed: { "@type": "AdministrativeArea", name: `Provincia de ${province.name}` },
      }),
    ],
  }),
  component: () => <ProvincePage province={province} />,
});
