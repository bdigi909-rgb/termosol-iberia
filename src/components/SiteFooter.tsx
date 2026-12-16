import { Link } from "@tanstack/react-router";
import { openCookieSettings } from "@/components/CookieBanner";
import { BrandLogo } from "@/components/BrandLogo";
import { PROVINCE_LIST } from "@/lib/provinces";
import { COMPANY } from "@/lib/company";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-2">
          <Link to="/" className="inline-block max-w-full">
            <BrandLogo footer />
          </Link>
          <p className="text-sm text-navy-foreground/80">
            {[COMPANY.name, COMPANY.cif && `CIF ${COMPANY.cif}`, COMPANY.address]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {COMPANY.rea && (
            <p className="text-sm text-navy-foreground/80">
              Empresa instaladora inscrita en el REA nº {COMPANY.rea}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold">Contacto</p>
          <p className="text-sm text-navy-foreground/80">Teléfono:{" "}
            <a href="tel:+34930414220" className="hover:text-navy-foreground hover:underline">+34 930 414 220</a>
          </p>
          <p className="text-sm text-navy-foreground/80">WhatsApp:{" "}
            <a href={COMPANY.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-navy-foreground hover:underline">+34 930 414 220</a>
          </p>
          <p className="text-sm text-navy-foreground/80">Email:{" "}
            <a href="mailto:contacto@termosoliberia.es" className="hover:text-navy-foreground hover:underline">
              contacto@termosoliberia.es
            </a></p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold">Aislamiento de desván por provincia</p>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm text-navy-foreground/80 sm:grid-cols-2 lg:grid-cols-1">
            {PROVINCE_LIST.map((province) => (
              <li key={province.slug}>
                <a href={`/${province.slug}`} className="hover:text-navy-foreground hover:underline">
                  Aislamiento de desván en {province.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold">Legal</p>
          <ul className="space-y-1.5 text-sm text-navy-foreground/80">
            <li>
              <Link to="/aviso-legal" className="hover:text-navy-foreground hover:underline">
                Aviso legal
              </Link>
            </li>
            <li>
              <Link to="/privacidad" className="hover:text-navy-foreground hover:underline">
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link to="/cookies" className="hover:text-navy-foreground hover:underline">
                Cookies
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openCookieSettings}
                className="text-left hover:text-navy-foreground hover:underline"
              >
                Configuración de cookies
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
