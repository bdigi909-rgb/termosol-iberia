import { useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import type { CalculatorState } from "@/lib/calculator";

const SPANISH_PHONE_REGEX = /^(?:(?:\+|00)34[\s.-]?)?[6789](?:[\s.-]?\d){8}$/;
const SPANISH_POSTAL_REGEX = /^(?:0[1-9]|[1-4]\d|5[0-2])\d{3}$/;

export const leadSchema = z.object({
  nombre: z.string().trim().min(2, "Introduce tu nombre.").max(100, "Máximo 100 caracteres."),
  telefono: z
    .string()
    .trim()
    .refine((val) => SPANISH_PHONE_REGEX.test(val), "Introduce un teléfono español válido (9 dígitos)."),
  codigo_postal: z
    .string()
    .trim()
    .refine((val) => SPANISH_POSTAL_REGEX.test(val), "Introduce un código postal válido de 5 dígitos."),
  tipo_vivienda: z.enum(["Casa unifamiliar", "Adosado", "Otro"]),
  tiene_buhardilla: z.boolean(),
  consentimiento: z.boolean().refine((val) => val === true, "Debes aceptar la política de privacidad."),
});

type LeadFormValues = z.infer<typeof leadSchema>;

function zodFormResolver(values: LeadFormValues) {
  const parsed = leadSchema.safeParse(values);
  if (parsed.success) {
    return { values: parsed.data, errors: {} };
  }
  const errors: FieldErrors<LeadFormValues> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof LeadFormValues | undefined;
    if (field && !errors[field]) {
      errors[field] = { type: "validation", message: issue.message };
    }
  }
  return { values: {}, errors };
}

export function LeadForm({ calculatorState }: { calculatorState: CalculatorState }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodFormResolver,
    defaultValues: {
      nombre: "",
      telefono: "",
      codigo_postal: "",
      tipo_vivienda: "Casa unifamiliar",
      tiene_buhardilla: true,
      consentimiento: false,
    },
  });

  const onSubmit = async (data: LeadFormValues) => {
    setSubmitError(null);
    const { error } = await supabase.from("leads").insert({
      nombre: data.nombre,
      telefono: data.telefono,
      codigo_postal: data.codigo_postal,
      tipo_vivienda: data.tipo_vivienda,
      tiene_buhardilla: data.tiene_buhardilla,
      zona_estimada: calculatorState.interacted ? calculatorState.zone : null,
      superficie: calculatorState.interacted ? calculatorState.surface : null,
      kwh_estimado: calculatorState.interacted ? calculatorState.kwh : null,
      source: "landing",
    });

    if (error) {
      setSubmitError("No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos momentos.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      id="contacto"
      className="scroll-mt-24 rounded-xl bg-card p-6 text-card-foreground shadow-sm sm:p-8"
    >
      <h2 className="text-xl font-bold text-foreground sm:text-2xl">
        Comprueba tu vivienda en 2 minutos
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Te llamamos para confirmar si cumples los requisitos. Sin compromiso.
      </p>

      {submitted ? (
        <div className="mt-6 flex items-start gap-3 rounded-lg bg-surface-soft p-4 text-foreground">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
          <p className="text-sm font-medium leading-relaxed">
            ¡Gracias! Te llamaremos en menos de 24 h laborables.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-foreground">
              Nombre *
            </label>
            <input
              id="nombre"
              type="text"
              autoComplete="name"
              {...register("nombre")}
              className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-navy focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {errors.nombre && (
              <p className="mt-1 text-xs text-destructive">{errors.nombre.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="telefono" className="block text-sm font-medium text-foreground">
                Teléfono *
              </label>
              <input
                id="telefono"
                type="tel"
                autoComplete="tel"
                placeholder="600 000 000"
                {...register("telefono")}
                className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-navy focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.telefono && (
                <p className="mt-1 text-xs text-destructive">{errors.telefono.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="codigo_postal" className="block text-sm font-medium text-foreground">
                Código postal *
              </label>
              <input
                id="codigo_postal"
                type="text"
                inputMode="numeric"
                maxLength={5}
                placeholder="47001"
                {...register("codigo_postal")}
                className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-navy focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.codigo_postal && (
                <p className="mt-1 text-xs text-destructive">{errors.codigo_postal.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="tipo_vivienda" className="block text-sm font-medium text-foreground">
              Tipo de vivienda
            </label>
            <select
              id="tipo_vivienda"
              {...register("tipo_vivienda")}
              className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-navy focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="Casa unifamiliar">Casa unifamiliar</option>
              <option value="Adosado">Adosado</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div className="flex items-start gap-2.5">
            <input
              id="tiene_buhardilla"
              type="checkbox"
              {...register("tiene_buhardilla")}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-navy"
            />
            <label htmlFor="tiene_buhardilla" className="text-sm leading-snug text-foreground">
              Tengo una buhardilla o desván sin uso como vivienda
            </label>
          </div>

          <div>
            <div className="flex items-start gap-2.5">
              <input
                id="consentimiento"
                type="checkbox"
                {...register("consentimiento")}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-navy"
              />
              <label htmlFor="consentimiento" className="text-xs leading-relaxed text-muted-foreground">
                He leído y acepto la{" "}
                <Link to="/privacidad" className="font-medium text-foreground underline underline-offset-2">
                  Política de privacidad
                </Link>{" "}
                para que Termosol Iberia S.L. me llame sobre esta consulta. *
              </label>
            </div>
            {errors.consentimiento && (
              <p className="mt-1 text-xs text-destructive">{errors.consentimiento.message}</p>
            )}
          </div>

          {submitError && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-amber px-5 py-3 text-sm font-semibold text-amber-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isSubmitting ? "Enviando..." : "Quiero que me llamen"}
          </button>
        </form>
      )}
    </div>
  );
}