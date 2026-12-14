import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const FAQ_ITEMS = [
  {
    question: "¿Qué viviendas son elegibles?",
    answer:
      "Viviendas privadas existentes en nuestra zona de trabajo (zonas climáticas D y E) con una buhardilla, desván o bajocubierta no habitable y accesible.",
  },
  {
    question: "¿En qué zona trabajáis?",
    answer:
      "En Castilla y León (Ávila, Burgos, León, Palencia, Salamanca, Segovia, Soria, Valladolid y Zamora), La Rioja, Navarra, Álava, Huesca, Teruel, Cuenca y Guadalajara. De momento no atendemos viviendas de otras provincias.",
  },
  {
    question: "¿Qué es un CAE?",
    answer:
      "Un Certificado de Ahorro Energético acredita 1 kWh de ahorro anual de energía final. Las empresas energéticas obligadas los compran para cumplir sus objetivos de eficiencia.",
  },
  {
    question: "¿Necesito un certificado energético?",
    answer:
      "Sí. Si no lo tienes, lo gestionamos nosotros con un técnico competente como parte del expediente.",
  },
  {
    question: "¿Qué material usáis?",
    answer:
      "Lana mineral o celulosa insuflada, con marcado CE y declaración de prestaciones, en el espesor que exige el CTE para tu zona.",
  },
  {
    question: "¿Cuánto tarda todo el proceso?",
    answer:
      "La visita y el presupuesto en pocos días; la instalación, un día. La verificación del ahorro la gestionamos después, sin que tengas que hacer nada.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-foreground transition-colors hover:bg-surface-soft/50 sm:px-6"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
