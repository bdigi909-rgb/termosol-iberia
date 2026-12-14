import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, MapPin } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { Photo } from "@/components/Photo";
import { calculateEstimatedKwh, type CalculatorState } from "@/lib/calculator";
import type { ProvinceContent } from "@/lib/provinces";
import { SERVED_AREA_TEXT } from "@/lib/lead";

const STEPS = [
  "Estudio gratuito: comprobamos tu zona climática, el año de construcción y el acceso al desván.",
  "Presupuesto cerrado por escrito, con lo que cubren los CAE antes de empezar.",
  "Instalación en 1 día: insuflamos el aislamiento sin obras dentro de casa.",
  "Nosotros gestionamos la verificación del ahorro y el expediente CAE.",
];

export function ProvincePage({ province }: { province: ProvinceContent }) {
  const [calculatorState] = useState<CalculatorState>({
    zone: province.capitalZone,
    yearBand: "pre1978",
    surface: 100,
    kwh: calculateEstimatedKwh(province.capitalZone, "pre1978", 100),
    interacted: false,
  });

  return (
    <main>
      <section className="bg-surface-soft py-14 text-foreground sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Link
              to="/"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              ← Termosol Iberia
            </Link>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 rounded-full border-2 border-primary bg-background px-4 py-1.5 text-sm font-bold text-primary sm:text-base">
              <span>{province.name}</span>
              <span aria-hidden="true" className="text-amber">
                ·
              </span>
              <span>Sistema CAE</span>
              <span aria-hidden="true" className="text-amber">
                ·
              </span>
              <span>Real Decreto 36/2023</span>
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              Aislamiento de desván en{" "}
              <span className="bg-amber px-1 text-amber-foreground">{province.name}</span>{" "}
              financiado con CAE
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {province.intro}
            </p>

            <div className="mt-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl border-2 border-amber bg-background px-5 py-3">
              <span className="font-display text-3xl font-bold text-primary sm:text-4xl">
                Desde 1&nbsp;€
              </span>
              <span className="text-sm font-semibold text-foreground sm:text-base">
                si cumples los requisitos del programa CAE*
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              *Importe final confirmado por escrito tras el estudio gratuito, según zona climática,
              superficie y año de construcción.
            </p>
          </div>

          <div className="lg:col-span-5">
            <LeadForm calculatorState={calculatorState} />
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground">
              Aislar el desván con el clima de {province.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{province.climate}</p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{province.homes}</p>
          </div>
          <Photo
            src="/images/desvan-vacio.jpg"
            alt={`Desván no habitable listo para aislar en ${province.name}`}
            className="hidden lg:block"
          />
        </div>
      </section>

      <section className="bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground">Cómo trabajamos en {province.name}</h2>
          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {STEPS.map((step, idx) => (
              <li key={step} className="flex gap-3 rounded-xl border border-border bg-card p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {idx + 1}
                </span>
                <span className="text-sm leading-relaxed text-foreground">{step}</span>
              </li>
            ))}
          </ol>

          <h3 className="mt-12 text-xl font-bold text-foreground">
            Algunos municipios donde trabajamos
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {province.towns.map((town) => (
              <li
                key={town}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground"
              >
                <MapPin className="h-4 w-4 text-leaf" aria-hidden="true" />
                {town}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
            Atendemos todos los municipios de {province.name}. Nuestra zona de trabajo: {SERVED_AREA_TEXT}.
          </p>
        </div>
      </section>
    </main>
  );
}
