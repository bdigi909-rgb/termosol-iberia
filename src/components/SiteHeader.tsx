import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#calculadora", label: "Calcula tu ahorro" },
  { href: "/#transparencia", label: "Sin letra pequeña" },
  { href: "/#faq", label: "Preguntas" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-20 lg:px-8">
        <Link to="/" className="flex min-w-0 max-w-72 items-center">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Button asChild variant="cta" className="h-auto whitespace-normal px-4 py-2">
            <a href="/#contacto">
            Comprobar mi vivienda
            </a>
          </Button>
        </nav>

        <Button
          variant="ghost"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-foreground hover:bg-surface-soft lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-border bg-background px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-foreground"
              >
                {item.label}
              </a>
            ))}
            <Button asChild variant="cta" className="mt-1 h-auto whitespace-normal px-4 py-2.5">
            <a
              href="/#contacto"
              onClick={() => setOpen(false)}
            >
              Comprobar mi vivienda
            </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
