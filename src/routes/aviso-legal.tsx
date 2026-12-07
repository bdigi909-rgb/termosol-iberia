import { createFileRoute, Link } from "@tanstack/react-router";
import { canonicalLinks, ogUrlMeta } from "@/lib/seo";

export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: [
      { title: "Aviso legal | Termosol Iberia S.L." },
      { name: "description", content: "Aviso legal y datos identificativos de Termosol Iberia S.L." },
      { property: "og:title", content: "Aviso legal | Termosol Iberia S.L." },
      { property: "og:description", content: "Aviso legal y datos identificativos de Termosol Iberia S.L." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ogUrlMeta("/aviso-legal"),
    ],
    links: canonicalLinks("/aviso-legal"),
  }),
  component: AvisoLegalPage,
});

function AvisoLegalPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
        ← Volver a la página principal
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-foreground">Aviso legal</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
        <p>
          En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la
          Sociedad de la Información y Comercio Electrónico (LSSI-CE), se facilitan los siguientes
          datos identificativos del titular del sitio web:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Titular: Termosol Iberia S.L.</li>
          <li>CIF: [CIF]</li>
          <li>Domicilio social: [Dirección]</li>
          <li>Inscripción REA: Nº [Nº REA]</li>
          <li>Teléfono: <a href="tel:+34930414220" className="underline hover:no-underline">+34 930 414 220</a></li>
          <li>Correo electrónico: <a href="mailto:contacto@termosoliberia.es" className="underline hover:no-underline">contacto@termosoliberia.es</a></li>
        </ul>
        <p>
          [Texto pendiente de completar por el titular con los datos registrales del Registro
          Mercantil y las condiciones de uso del sitio web.]
        </p>
      </div>
    </main>
  );
}