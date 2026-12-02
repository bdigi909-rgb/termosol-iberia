import {
  calculateEstimatedKwh,
  formatKwh,
  type CalculatorState,
  type ClimateZone,
  type YearBand,
} from "@/lib/calculator";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/Photo";

// Castilla y León: todas las provincias están en zona climática D o E.
const ZONES: ClimateZone[] = ["D", "E"];
const YEAR_BANDS: { id: YearBand; label: string }[] = [
  { id: "pre1978", label: "Hasta 1978" },
  { id: "1979_2006", label: "1979 – 2006" },
  { id: "post2007", label: "Desde 2007" },
];

export function SavingsCalculator({
  state,
  onChange,
}: {
  state: CalculatorState;
  onChange: (next: CalculatorState) => void;
}) {
  const update = (patch: Partial<Pick<CalculatorState, "zone" | "yearBand" | "surface">>) => {
    const zone = patch.zone ?? state.zone;
    const yearBand = patch.yearBand ?? state.yearBand;
    const surface = patch.surface ?? state.surface;
    onChange({
      zone,
      yearBand,
      surface,
      kwh: calculateEstimatedKwh(zone, yearBand, surface),
      interacted: true,
    });
  };

  return (
    <section id="calculadora" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            ¿Cuánta energía dejarías de perder?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Estimación según los valores oficiales de la ficha RES022 del catálogo CAE (MITECO, BOE
            6/6/2026). El ahorro real se limita al 50 % del consumo de calefacción de tu certificado
            energético.
          </p>
        </div>
        <Photo
          src="/images/tejado-chimenea.jpg"
          alt="Tejado de teja con chimenea encendida en invierno"
          caption="Imagen ilustrativa"
          className="hidden lg:block"
        />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 rounded-xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            <div>
              <span className="block text-sm font-semibold text-foreground">Zona climática</span>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5" role="group" aria-label="Zona climática">
                {ZONES.map((z) => {
                  const active = state.zone === z;
                  return (
                    <Button
                      variant="outline"
                      key={z}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update({ zone: z })}
                      className={
                        active
                          ? "h-auto min-h-11 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy hover:text-navy-foreground"
                          : "h-auto min-h-11 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-soft"
                      }
                    >
                      Zona {z}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-foreground">
                Año de construcción
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3" role="group" aria-label="Año de construcción">
                {YEAR_BANDS.map((band) => {
                  const active = state.yearBand === band.id;
                  return (
                    <Button
                      variant="outline"
                      key={band.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update({ yearBand: band.id })}
                      className={
                        active
                          ? "h-auto min-h-11 rounded-md bg-navy px-3 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy hover:text-navy-foreground"
                          : "h-auto min-h-11 rounded-md border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-soft"
                      }
                    >
                      {band.label}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="superficie-slider" className="text-sm font-semibold text-foreground">
                  Superficie de la buhardilla
                </label>
                <span className="font-display text-lg font-bold text-foreground">
                  {state.surface} m²
                </span>
              </div>
              <input
                id="superficie-slider"
                type="range"
                min={30}
                max={200}
                step={5}
                value={state.surface}
                onChange={(e) => update({ surface: Number(e.target.value) })}
                className="mt-3 h-2 w-full cursor-pointer accent-navy"
              />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>30 m²</span>
                <span>200 m²</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-navy p-6 text-navy-foreground sm:p-8 lg:col-span-5">
            <p className="text-sm text-navy-foreground/80">Ahorro estimado de energía:</p>
            <p className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {formatKwh(state.kwh)} kWh/año
            </p>
            <p className="mt-4 text-xs leading-relaxed text-navy-foreground/75">
              Cálculo orientativo para zona {state.zone} y {state.surface} m² según ficha RES022.
            </p>
            <Button asChild variant="cta" className="mt-6 h-auto w-full whitespace-normal px-5 py-3">
            <a href="#contacto">
              Confirmar con un técnico
            </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}