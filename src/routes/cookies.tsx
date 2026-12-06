import { createFileRoute, Link } from "@tanstack/react-router";
import { canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { openCookieSettings } from "@/components/CookieBanner";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Política de cookies | Termosol Iberia S.L." },
      {
        name: "description",
        content:
          "Información sobre el uso de cookies y medición de visitas en Termosol Iberia S.L.",
      },
      { property: "og:title", content: "Política de cookies | Termosol Iberia S.L." },
      {
        property: "og:description",
        content:
          "Información sobre el uso de cookies y medición de visitas en Termosol Iberia S.L.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ogUrlMeta("/cookies"),
    ],
    links: canonicalLinks("/cookies"),
  }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
        ← Volver a la página principal
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-foreground">Política de cookies</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
        <p>
          En cumplimiento del artículo 22.2 de la LSSI-CE y las directrices de la AEPD, te
          informamos de que este sitio web cuenta visitas sin cookies y, solo si aceptas, mide clics
          en botones y enlaces para mejorar el servicio.
        </p>
        <p>
          Además, solo si aceptas las cookies de publicidad, utilizamos el píxel de Meta (Meta
          Platforms Ireland Ltd.), que instala cookies como <code>_fbp</code> para medir qué
          anuncios de Facebook e Instagram generan solicitudes y mostrar nuestra publicidad a
          personas interesadas. Duración: hasta 90 días. Más información en la{" "}
          <a
            href="https://www.facebook.com/privacy/policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:no-underline"
          >
            política de privacidad de Meta
          </a>
          .
        </p>
        <p>
          Puedes modificar o retirar tu consentimiento en cualquier momento desde el panel de
          configuración:
        </p>
        <button
          type="button"
          onClick={openCookieSettings}
          className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground transition-opacity hover:opacity-90"
        >
          Abrir configuración de cookies
        </button>
      </div>
    </main>
  );
}
