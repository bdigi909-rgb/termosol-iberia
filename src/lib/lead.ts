import { z } from "zod";
import type { CalculatorState, YearBand } from "@/lib/calculator";

/** Provincias atendidas (Castilla y León) y el prefijo de su código postal. */
export const SERVED_PROVINCES: Record<string, string> = {
  "05": "Ávila",
  "09": "Burgos",
  "24": "León",
  "34": "Palencia",
  "37": "Salamanca",
  "40": "Segovia",
  "42": "Soria",
  "47": "Valladolid",
  "49": "Zamora",
};

export function isServedPostalCode(value: string): boolean {
  return /^\d{5}$/.test(value) && value.slice(0, 2) in SERVED_PROVINCES;
}

export function provinceFromPostalCode(value: string): string | null {
  return SERVED_PROVINCES[value.slice(0, 2)] ?? null;
}

export const contactSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "Introduce tu nombre y apellidos.")
    .max(100, "Máximo 100 caracteres."),
  telefono: z
    .string()
    .trim()
    .refine(
      (value) => /^(?:(?:\+|00)34[\s.-]?)?[6789](?:[\s.-]?\d){8}$/.test(value),
      "Introduce un teléfono español de 9 cifras que empiece por 6, 7, 8 o 9 (ej.: 612 345 678).",
    ),
  codigo_postal: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Introduce un código postal de 5 dígitos.")
    .refine(
      (value) => isServedPostalCode(value),
      "Por ahora solo trabajamos en Castilla y León (Ávila, Burgos, León, Palencia, Salamanca, Segovia, Soria, Valladolid y Zamora).",
    ),
  // El cahier des charges pide la localidad exacta: la altitud puede cambiar la zona climática.
  municipio: z
    .string()
    .trim()
    .min(2, "Indica el municipio de la vivienda.")
    .max(80, "Máximo 80 caracteres."),
});

// Formulario simplificado (decisión del cliente): solo los datos esenciales.
// El resto (tipo de vivienda, aislamiento, superficie…) se pregunta por teléfono.
export const leadSchema = contactSchema.extend({
  tiene_desvan: z.enum(["Sí", "No", "No estoy seguro"], { error: "Selecciona una opción." }),
  acceso_desvan: z.enum(["Sí", "No", "No lo sé"], { error: "Selecciona una opción." }),
  es_propietario: z.enum(["Sí", "No"], { error: "Selecciona una opción." }),
  calefaccion: z.enum(
    ["Gas", "Gasóleo", "Eléctrica", "Leña o pellets", "Bomba de calor", "Otra", "Sin calefacción"],
    { error: "Selecciona una opción." },
  ),
  anio_construccion: z.enum(["Antes de 1979", "1979 – 2006", "Después de 2006", "No lo sé"], {
    error: "Selecciona una opción.",
  }),
  consentimiento: z
    .boolean()
    .refine((value) => value === true, "Debes aceptar la política de privacidad."),
  // Opcional: permite enviar a Meta, cifrados, los datos de esta solicitud para medir los anuncios.
  medicion_meta: z.boolean().optional(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
export type QuestionName = Exclude<
  keyof LeadFormValues,
  keyof z.infer<typeof contactSchema> | "consentimiento" | "medicion_meta"
>;

export const LEAD_QUESTIONS: {
  name: QuestionName;
  label: string;
  options: readonly string[];
  /** "buttons" para respuestas cortas (un clic), "select" para listas largas. */
  kind: "buttons" | "select";
}[] = [
  {
    name: "tiene_desvan",
    label: "¿Tienes un desván o buhardilla sin uso como vivienda?",
    options: leadSchema.shape.tiene_desvan.options,
    kind: "buttons",
  },
  {
    name: "acceso_desvan",
    label: "¿Se puede acceder al desván (trampilla, escalera…)?",
    options: leadSchema.shape.acceso_desvan.options,
    kind: "buttons",
  },
  {
    name: "es_propietario",
    label: "¿Eres el propietario de la vivienda?",
    options: leadSchema.shape.es_propietario.options,
    kind: "buttons",
  },
  {
    name: "calefaccion",
    label: "¿Cuál es tu calefacción principal?",
    options: leadSchema.shape.calefaccion.options,
    kind: "select",
  },
  {
    name: "anio_construccion",
    label: "Año aproximado de construcción de la casa",
    options: leadSchema.shape.anio_construccion.options,
    kind: "select",
  },
];

const YEAR_ANSWERS: Record<YearBand, LeadFormValues["anio_construccion"]> = {
  pre1978: "Antes de 1979",
  "1979_2006": "1979 – 2006",
  post2007: "Después de 2006",
};

export function calculatorYearAnswer(state: CalculatorState) {
  return state.interacted ? YEAR_ANSWERS[state.yearBand] : undefined;
}

export function leadPayload(data: LeadFormValues, state: CalculatorState) {
  const { consentimiento: _consent, medicion_meta, ...answers } = data;
  return {
    ...answers,
    medicion_meta: medicion_meta === true,
    // Columna obligatoria en la tabla existente; ya no se pregunta en el formulario.
    tipo_vivienda: "No indicado",
    zona_estimada: state.interacted ? state.zone : null,
    superficie: state.interacted ? state.surface : null,
    kwh_estimado: state.interacted ? state.kwh : null,
    source: "landing",
  };
}
