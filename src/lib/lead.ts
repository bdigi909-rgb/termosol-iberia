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
    .min(2, "Introduce tu nombre completo.")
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

export const leadSchema = contactSchema.extend({
  es_propietario: z.enum(["Sí", "No"], { error: "Selecciona una opción." }),
  tipo_vivienda: z.enum(["Casa unifamiliar", "Adosado", "Piso", "Local u oficina (no es vivienda)", "Otro"], {
    error: "Selecciona una opción.",
  }),
  tiene_desvan: z.enum(["Sí", "No", "No estoy seguro"], { error: "Selecciona una opción." }),
  acceso_desvan: z.enum(["Trampilla", "Puerta o escalera", "No hay acceso", "No lo sé"], {
    error: "Selecciona una opción.",
  }),
  aislamiento_existente: z.enum(
    ["No", "Sí, poco (menos de 10 cm)", "Sí, bien aislado", "No lo sé"],
    { error: "Selecciona una opción." },
  ),
  anio_construccion: z.enum(["Antes de 1979", "1979 – 2006", "Después de 2006", "No lo sé"], {
    error: "Selecciona una opción.",
  }),
  superficie_desvan: z.enum(["Menos de 50 m²", "50 – 100 m²", "Más de 100 m²", "No lo sé"], {
    error: "Selecciona una opción.",
  }),
  calefaccion: z.enum(["Gas", "Gasóleo", "Eléctrica", "Leña o pellets", "Bomba de calor", "Otra", "Sin calefacción"], {
    error: "Selecciona una opción.",
  }),
  horario_llamada: z.enum(["Mañana", "Tarde", "Indiferente"], { error: "Selecciona una opción." }),
  email: z
    .string()
    .trim()
    .max(120, "Máximo 120 caracteres.")
    .refine(
      (value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
      "Introduce un email válido o déjalo vacío.",
    )
    .optional(),
  consentimiento: z
    .boolean()
    .refine((value) => value === true, "Debes aceptar la política de privacidad."),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
export type QuestionName = Exclude<
  keyof LeadFormValues,
  keyof z.infer<typeof contactSchema> | "consentimiento" | "email"
>;

export const LEAD_QUESTIONS: { name: QuestionName; label: string; options: readonly string[] }[] = [
  {
    name: "es_propietario",
    label: "¿Eres propietario de la vivienda?",
    options: leadSchema.shape.es_propietario.options,
  },
  {
    name: "tipo_vivienda",
    label: "¿Qué tipo de vivienda tienes?",
    options: leadSchema.shape.tipo_vivienda.options,
  },
  {
    name: "tiene_desvan",
    label: "¿Tienes un desván o buhardilla sin uso como vivienda?",
    options: leadSchema.shape.tiene_desvan.options,
  },
  {
    name: "acceso_desvan",
    label: "¿Cómo se accede al desván?",
    options: leadSchema.shape.acceso_desvan.options,
  },
  {
    name: "aislamiento_existente",
    label: "¿El desván ya tiene aislamiento?",
    options: leadSchema.shape.aislamiento_existente.options,
  },
  {
    name: "anio_construccion",
    label: "Año aproximado de construcción",
    options: leadSchema.shape.anio_construccion.options,
  },
  {
    name: "superficie_desvan",
    label: "Superficie aproximada del desván",
    options: leadSchema.shape.superficie_desvan.options,
  },
  {
    name: "calefaccion",
    label: "¿Cuál es tu calefacción principal?",
    options: leadSchema.shape.calefaccion.options,
  },
  {
    name: "horario_llamada",
    label: "¿Cuándo prefieres que te llamemos?",
    options: leadSchema.shape.horario_llamada.options,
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
  const { consentimiento: _consent, email, ...answers } = data;
  return {
    ...answers,
    email: email ? email : null,
    zona_estimada: state.interacted ? state.zone : null,
    superficie: state.interacted ? state.surface : null,
    kwh_estimado: state.interacted ? state.kwh : null,
    source: "landing",
  };
}
