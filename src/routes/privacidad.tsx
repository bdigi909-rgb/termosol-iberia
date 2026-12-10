import { createFileRoute, Link } from "@tanstack/react-router";
import { canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { COMPANY } from "@/lib/company";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad | Termosol Iberia S.L." },
      { name: "description", content: "Información sobre protección de datos (RGPD y LOPDGDD) de Termosol Iberia S.L." },
      { property: "og:title", content: "Política de privacidad | Termosol Iberia S.L." },
      { property: "og:description", content: "Información sobre protección de datos (RGPD y LOPDGDD) de Termosol Iberia S.L." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ogUrlMeta("/privacidad"),
    ],
    links: canonicalLinks("/privacidad"),
  }),
  component: PrivacidadPage,
});

function PrivacidadPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
        ← Volver a la página principal
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-foreground">Política de privacidad</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
        <p>
          De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD),
          te informamos sobre el tratamiento de tus datos personales:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Responsable: Termosol Iberia S.L. ({[COMPANY.cif && `CIF ${COMPANY.cif}`, COMPANY.address].filter(Boolean).map((v) => `${v}, `).join("")}<a href="mailto:contacto@termosoliberia.es" className="underline hover:no-underline">contacto@termosoliberia.es</a>).</li>
          <li>
            Finalidad: atender tu solicitud de estudio de elegibilidad CAE y contactar contigo por
            teléfono para preparar un presupuesto sin compromiso.
          </li>
          <li>Legitimación: consentimiento expreso del interesado (art. 6.1.a RGPD).</li>
          <li>
            Medición de anuncios (opcional): solo si marcas la casilla correspondiente del
            formulario, enviamos a Meta Platforms Ireland Ltd., cifrados (hash SHA-256), tu
            teléfono, código postal, municipio y nombre, junto con el identificador del clic en el
            anuncio, para medir la eficacia de nuestras campañas (API de Conversiones de Meta).
            Puedes retirar este consentimiento en cualquier momento escribiendo a{" "}
            <a href="mailto:contacto@termosoliberia.es" className="underline hover:no-underline">
              contacto@termosoliberia.es
            </a>
            .
          </li>
          <li>
            Conservación: durante el tiempo necesario para atender la solicitud y cumplir las
            obligaciones legales aplicables.
          </li>
          <li>
            Derechos: puedes ejercer tus derechos de acceso, rectificación, supresión, oposición,
            limitación y portabilidad escribiendo a <a href="mailto:contacto@termosoliberia.es" className="underline hover:no-underline">contacto@termosoliberia.es</a>. También puedes reclamar ante la AEPD
            (www.aepd.es).
          </li>
        </ul>
      </div>
    </main>
  );
}