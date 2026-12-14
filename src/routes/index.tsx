import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, Check, Clock, MapPin, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { FaqSection } from "@/components/FaqSection";
import { Photo } from "@/components/Photo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { calculateEstimatedKwh, type CalculatorState } from "@/lib/calculator";
import { FAQ_ITEMS } from "@/components/FaqSection";
import { COMPANY } from "@/lib/company";
import { BUSINESS_JSON_LD, canonicalLinks, jsonLdScript, ogUrlMeta } from "@/lib/seo";
import { Button } from "@/components/ui/button";

const PAGE_TITLE =
  "Aislar desván o buhardilla financiado con CAE | Termosol Iberia";
const PAGE_DESCRIPTION =
  "Aísla tu desván o buhardilla en un día. Insuflamos aislamiento en desvanes no habitables de viviendas unifamiliares de Castilla y León, La Rioja, Navarra, Álava, Aragón y Castilla-La Mancha (zonas D y E), financiado con Certificados de Ahorro Energético (CAE).";

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      ogUrlMeta("/"),
    ],
    links: canonicalLinks("/"),
    scripts: [jsonLdScript(BUSINESS_JSON_LD), jsonLdScript(FAQ_JSON_LD)],
  }),
  component: Index,
});

const HERO_CHECKS = [
  "Sin obras dentro de casa",
  "Instalación en 1 día",
  "Precio final cerrado por escrito",
];

const TRUST_ITEMS = [
  ...(COMPANY.rea
    ? [{ icon: Building2, text: `Empresa instaladora inscrita en el REA — Nº ${COMPANY.rea}` }]
    : []),
  { icon: ShieldCheck, text: "Ahorro verificado por verificador acreditado ENAC" },
  { icon: Clock, text: "1 día de instalación, sin escombros ni mudanzas" },
  { icon: MapPin, text: "Castilla y León, La Rioja, Navarra, Álava, Huesca, Teruel, Cuenca y Guadalajara — zonas D y E" },
];

const STEPS = [
  {
    num: "1",
    title: "Estudio gratuito",
    body: "Comprobamos tu zona climática, el año de construcción (catastro) y el acceso a la buhardilla.",
  },
  {
    num: "2",
    title: "Presupuesto cerrado",
    body: "Te damos por escrito el precio de la obra, el valor CAE que se descuenta y lo que pagas tú. Sin sorpresas.",
  },
  {
    num: "3",
    title: "Instalación en 1 día",
    body: "Insuflamos lana mineral o celulosa con el espesor que exige el CTE para tu zona. Fotos antes y después.",
  },
  {
    num: "4",
    title: "Ahorras desde el primer invierno",
    body: "Gestionamos la verificación y la emisión de los CAE. Tú notas la casa más templada y la factura más baja.",
  },
];

const TRANSPARENCY_CARDS = [
  {
    title: "¿Cómo puede costar 1 €?",
    body: "Las energéticas compran el ahorro que genera tu aislamiento (los CAE). Si tu vivienda cumple los requisitos, ese valor cubre la obra y tú pagas desde 1 €. El importe queda fijado en el contrato antes de empezar.",
  },
  {
    title: "No somos «el Gobierno»",
    body: "Somos una empresa privada. La obra se financia con CAE, un mecanismo estatal en el que las energéticas compran el ahorro que generas.",
  },
  {
    title: "Te explicamos la fiscalidad",
    body: "El valor de los CAE puede tener efectos en tu declaración de la renta. Te lo detallamos por escrito con el presupuesto.",
  },
];

function Index() {
  const [calculatorState, setCalculatorState] = useState<CalculatorState>({
    zone: "E",
    yearBand: "pre1978",
    surface: 100,
    kwh: calculateEstimatedKwh("E", "pre1978", 100),
    interacted: false,
  });

  return (
    <main>
      <section className="bg-surface-soft py-14 text-foreground sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="inline-flex flex-wrap items-center gap-x-2 rounded-full border-2 border-primary bg-background px-4 py-1.5 text-sm font-bold text-primary sm:text-base">
              <span>Zonas climáticas D y E</span>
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
              Aísla tu desván o buhardilla{" "}
              <span className="bg-amber px-1 text-amber-foreground">en un día</span> y deja de
              calentar el tejado.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Insuflamos aislamiento en desvanes y buhardillas no habitables de viviendas
              unifamiliares de Castilla y León, La Rioja, Navarra, Álava, Huesca, Teruel, Cuenca y
              Guadalajara (zonas climáticas D y E). El valor de los
              Certificados de Ahorro Energético (CAE) financia gran parte o la totalidad de la obra,
              y te lo confirmamos por escrito antes de empezar.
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

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="cta" className="h-auto whitespace-normal px-5 py-3">
                <a href="#contacto">Ver si mi casa es elegible</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto whitespace-normal border-primary px-5 py-3 text-base font-semibold hover:bg-background"
              >
                <a href="#calculadora">Calcular mi ahorro</a>
              </Button>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {HERO_CHECKS.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <Check
                    className="h-5 w-5 shrink-0 rounded-full bg-background p-0.5 text-leaf"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <LeadForm calculatorState={calculatorState} />
          </div>
        </div>
      </section>

      <section className="bg-background py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST_ITEMS.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden="true" />
              <p className="text-sm font-medium leading-snug text-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="problema"
        className="scroll-mt-24 border-t border-border bg-background py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <BeforeAfter
            stacked
            aspect="aspect-[3/2]"
            before={{
              src: "/images/desvan-antes.jpg",
              alt: "Desván con suelo de madera y vigas a la vista, sin aislamiento",
            }}
            after={{
              src: "/images/desvan-despues.jpg",
              alt: "El mismo desván con una capa gruesa de lana mineral insuflada sobre el suelo",
            }}
            caption="Simulación: el mismo desván antes y después del aislamiento insuflado (imágenes ilustrativas)."
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              El problema
            </p>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Un desván sin aislar es por donde se escapa tu calefacción.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              En una vivienda sin aislar, hasta un 30 % del calor puede perderse por la cubierta. En
              invierno pagas por calentar el tejado; en verano, el calor entra por el mismo sitio.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Con inviernos tan fríos como los de nuestra zona, aislar el desván o la buhardilla es una de las mejoras más
              rentables de una casa: se hace en un día y sin obras en las habitaciones.
            </p>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-24 bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Cómo funciona
              </p>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                Cuatro pasos, y tú solo abres la puerta.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Nos ocupamos de todo el expediente CAE: certificado energético, instalación, fotos,
                verificación y cesión del ahorro al sujeto delegado.
              </p>
            </div>
            <Photo
              src="/images/desvan-vacio.jpg"
              alt="Desván vacío con estructura de madera bajo cubierta"
              caption="Imagen ilustrativa"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.num} className="rounded-xl border border-border bg-card p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy font-display text-sm font-bold text-navy-foreground">
                  {step.num}
                </span>
                <h3 className="mt-4 text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SavingsCalculator state={calculatorState} onChange={setCalculatorState} />

      <section id="transparencia" className="scroll-mt-24 bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <Photo
              src="/images/tejado-espanol.jpg"
              alt="Tejado de teja árabe con buhardilla de madera"
              caption="Imagen ilustrativa"
            />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Sin letra pequeña
              </p>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                ¿Aislamiento desde 1 €? Así funciona, sin letra pequeña.
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRANSPARENCY_CARDS.map((card) => (
              <div key={card.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-foreground">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      <section className="bg-surface-soft py-14 text-foreground sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Este invierno, que el calor se quede en casa.
          </h2>
          <Button asChild variant="cta" className="h-auto shrink-0 whitespace-normal px-6 py-3">
            <a href="#contacto">Comprobar mi vivienda gratis</a>
          </Button>
        </div>
      </section>
    </main>
  );
}
