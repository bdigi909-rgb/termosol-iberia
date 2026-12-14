import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CalculatorState } from "@/lib/calculator";
import { currentFbc, newLeadEventId, trackLead } from "@/lib/meta-pixel";
import {
  calculatorYearAnswer,
  LEAD_QUESTIONS,
  leadPayload,
  leadSchema,
  type LeadFormValues,
} from "@/lib/lead";

export { leadSchema } from "@/lib/lead";

const LEADS_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxlvbGovSsBSN082wJoi_5_PCvnok25h8rScqAc1BD7NmnN1El87vXnjykr92EiOt4c/exec";

export function LeadForm({ calculatorState }: { calculatorState: CalculatorState }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const progressRef = useRef<HTMLParagraphElement>(null);
  const {
    register,
    control,
    handleSubmit,
    trigger,
    setValue,
    getFieldState,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      nombre: "",
      telefono: "",
      codigo_postal: "",
      municipio: "",
      consentimiento: false,
      medicion_meta: false,
    },
  });

  useEffect(() => {
    const answer = calculatorYearAnswer(calculatorState);
    if (answer && !getFieldState("anio_construccion").isDirty) {
      setValue("anio_construccion", answer, { shouldValidate: false });
    }
  }, [calculatorState.interacted, calculatorState.yearBand, getFieldState, setValue]);

  const continueForm = async () => {
    if (
      await trigger(["nombre", "telefono", "codigo_postal", "municipio"], { shouldFocus: true })
    ) {
      setStep(2);
      requestAnimationFrame(() => progressRef.current?.focus());
    }
  };

  const onSubmit = async (data: LeadFormValues) => {
    setSubmitError(null);
    const eventId = newLeadEventId();
    const meta = data.medicion_meta
      ? {
          meta_event_id: eventId,
          meta_fbc: currentFbc(),
          meta_url: window.location.href,
          meta_ua: navigator.userAgent,
        }
      : {};
    try {
      // Google Apps Script web app (Sheet "Solicitudes Termosol Iberia" on termosoliberia@gmail.com).
      // text/plain + no-cors avoids the CORS preflight that Apps Script does not answer.
      await fetch(LEADS_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...leadPayload(data, calculatorState), ...meta, source: "web" }),
      });
      setSubmitted(true);
      trackLead(eventId);
      requestAnimationFrame(() => progressRef.current?.focus());
    } catch {
      setSubmitError("No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos momentos.");
    }
  };

  return (
    <div
      id="contacto"
      className="scroll-mt-24 rounded-lg bg-card p-6 text-card-foreground shadow-sm sm:p-8"
    >
      <h2 className="text-xl font-bold text-foreground sm:text-2xl">
        Comprueba tu vivienda en 2 minutos
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Te llamamos para confirmar si cumples los requisitos. Sin compromiso.
      </p>
      <p
        ref={progressRef}
        tabIndex={-1}
        aria-live="polite"
        className="mt-5 text-sm font-semibold text-navy focus:outline-none"
      >
        {submitted ? "Solicitud enviada" : `Paso ${step} de 2`}
      </p>
      {!submitted && (
        <div className="mt-2 grid grid-cols-2 gap-2" aria-hidden="true">
          <span className="h-1 rounded-full bg-amber" />
          <span className={`h-1 rounded-full ${step === 2 ? "bg-amber" : "bg-border"}`} />
        </div>
      )}
      {submitted ? (
        <div
          className="mt-6 flex items-start gap-3 rounded-lg bg-surface-soft p-4 text-foreground"
          role="status"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-background text-leaf" />
          <p className="text-sm font-medium leading-relaxed">
            ¡Gracias! Te llamaremos en menos de 24 h laborables.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            if (step === 1) {
              event.preventDefault();
              void continueForm();
            } else {
              void handleSubmit(onSubmit)(event);
            }
          }}
          noValidate
          className="mt-5 space-y-5"
        >
          {step === 1 ? (
            <>
              {(
                [
                  {
                    name: "nombre",
                    label: "Nombre y apellidos",
                    type: "text",
                    autoComplete: "name",
                  },
                  {
                    name: "telefono",
                    label: "Teléfono",
                    type: "tel",
                    autoComplete: "tel",
                    placeholder: "600 000 000",
                  },
                  {
                    name: "codigo_postal",
                    label: "Código postal",
                    type: "text",
                    autoComplete: "postal-code",
                    placeholder: "47001",
                  },
                  {
                    name: "municipio",
                    label: "Municipio",
                    type: "text",
                    autoComplete: "address-level2",
                    placeholder: "Valladolid",
                  },
                ] as const
              ).map((item) => (
                <div key={item.name}>
                  <label htmlFor={item.name} className="block text-sm font-medium text-foreground">
                    {item.label} *
                  </label>
                  <input
                    id={item.name}
                    type={item.type}
                    autoComplete={item.autoComplete}
                    placeholder={"placeholder" in item ? item.placeholder : undefined}
                    inputMode={item.name === "codigo_postal" ? "numeric" : undefined}
                    maxLength={item.name === "codigo_postal" ? 5 : undefined}
                    required
                    aria-invalid={!!errors[item.name]}
                    aria-describedby={errors[item.name] ? `${item.name}-error` : undefined}
                    {...register(item.name, {
                      // Re-check while typing once an error is shown, so it disappears as soon as the value is fixed.
                      onChange: () => {
                        if (getFieldState(item.name).invalid) void trigger(item.name);
                      },
                    })}
                    className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-navy focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors[item.name] && (
                    <p
                      id={`${item.name}-error`}
                      className="mt-1 text-xs text-destructive"
                      role="alert"
                    >
                      {errors[item.name]?.message}
                    </p>
                  )}
                </div>
              ))}
              <Button type="submit" variant="cta" className="h-auto w-full py-3">
                Continuar <ArrowRight aria-hidden="true" />
              </Button>
            </>
          ) : (
            <>
              {LEAD_QUESTIONS.map((question) => (
                <fieldset key={question.name}>
                  <legend
                    id={`${question.name}-label`}
                    className="mb-2 text-sm font-semibold leading-snug text-foreground"
                  >
                    {question.label} *
                  </legend>
                  <Controller
                    name={question.name}
                    control={control}
                    render={({ field }) =>
                      question.kind === "select" ? (
                        <select
                          ref={field.ref}
                          name={field.name}
                          value={field.value ?? ""}
                          onChange={(event) => field.onChange(event.target.value || undefined)}
                          onBlur={field.onBlur}
                          aria-labelledby={`${question.name}-label`}
                          aria-required="true"
                          aria-invalid={!!errors[question.name]}
                          aria-describedby={
                            errors[question.name] ? `${question.name}-error` : undefined
                          }
                          className={`block w-full rounded-md border bg-background px-3 py-3 text-base focus:border-navy focus:outline-none focus:ring-2 focus:ring-ring ${field.value ? "border-navy text-foreground" : "border-input text-muted-foreground"}`}
                        >
                          <option value="">Seleccionar</option>
                          {question.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <div
                          role="radiogroup"
                          aria-labelledby={`${question.name}-label`}
                          aria-required="true"
                          aria-invalid={!!errors[question.name]}
                          aria-describedby={
                            errors[question.name] ? `${question.name}-error` : undefined
                          }
                          className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2"
                        >
                          {question.options.map((option, index) => (
                            <Button
                              key={option}
                              ref={index === 0 ? field.ref : undefined}
                              type="button"
                              role="radio"
                              aria-checked={field.value === option}
                              tabIndex={
                                field.value === option || (!field.value && index === 0) ? 0 : -1
                              }
                              variant="outline"
                              onClick={() => field.onChange(option)}
                              onBlur={field.onBlur}
                              onKeyDown={(event) => {
                                const forward =
                                  event.key === "ArrowRight" || event.key === "ArrowDown";
                                const backward =
                                  event.key === "ArrowLeft" || event.key === "ArrowUp";
                                if (!forward && !backward) return;
                                event.preventDefault();
                                const next =
                                  (index + (forward ? 1 : -1) + question.options.length) %
                                  question.options.length;
                                field.onChange(question.options[next]);
                                const buttons =
                                  event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                                    '[role="radio"]',
                                  );
                                buttons?.[next]?.focus();
                              }}
                              className={`h-auto min-h-12 justify-start whitespace-normal px-3 py-3 text-left text-sm leading-snug shadow-none ${field.value === option ? "border-navy bg-surface-soft text-navy ring-1 ring-navy hover:bg-surface-soft" : "border-border bg-background text-foreground hover:bg-surface-alt"}`}
                            >
                              <span
                                aria-hidden="true"
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${field.value === option ? "border-navy" : "border-input"}`}
                              >
                                {field.value === option && (
                                  <span className="h-2 w-2 rounded-full bg-leaf" />
                                )}
                              </span>
                              {option}
                            </Button>
                          ))}
                        </div>
                      )
                    }
                  />
                  {errors[question.name] && (
                    <p
                      id={`${question.name}-error`}
                      className="mt-1 text-xs text-destructive"
                      role="alert"
                    >
                      {errors[question.name]?.message}
                    </p>
                  )}
                </fieldset>
              ))}
              <div>
                <div className="flex items-start gap-2.5">
                  <input
                    id="consentimiento"
                    type="checkbox"
                    {...register("consentimiento")}
                    required
                    aria-invalid={!!errors.consentimiento}
                    aria-describedby={errors.consentimiento ? "consentimiento-error" : undefined}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-input accent-navy"
                  />
                  <label
                    htmlFor="consentimiento"
                    className="text-xs leading-relaxed text-muted-foreground"
                  >
                    He leído y acepto la{" "}
                    <Link
                      to="/privacidad"
                      className="font-medium text-foreground underline underline-offset-2"
                    >
                      Política de privacidad
                    </Link>{" "}
                    para que Termosol Iberia S.L. me llame sobre esta consulta. *
                  </label>
                </div>
                {errors.consentimiento && (
                  <p
                    id="consentimiento-error"
                    className="mt-1 text-xs text-destructive"
                    role="alert"
                  >
                    {errors.consentimiento.message}
                  </p>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <input
                  id="medicion_meta"
                  type="checkbox"
                  {...register("medicion_meta")}
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-input accent-navy"
                />
                <label htmlFor="medicion_meta" className="text-xs leading-relaxed text-muted-foreground">
                  (Opcional) Acepto que Termosol Iberia comparta con Meta, de forma cifrada, mi
                  teléfono y código postal para medir la eficacia de sus anuncios.
                </label>
              </div>
              {submitError && (
                <p
                  role="alert"
                  className="rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive"
                >
                  {submitError}
                </p>
              )}
              <Button
                type="submit"
                disabled={isSubmitting}
                variant="cta"
                className="h-auto w-full whitespace-normal py-3"
              >
                {isSubmitting ? "Enviando..." : "Quiero que me llamen"}
              </Button>
              <p className="text-center text-xs font-semibold text-navy">
                Estudio de la vivienda y de las ayudas gratis y sin compromiso.
              </p>
              <Button
                type="button"
                variant="link"
                disabled={isSubmitting}
                onClick={() => {
                  setStep(1);
                  requestAnimationFrame(() => progressRef.current?.focus());
                }}
                className="h-auto p-0 text-sm text-navy"
              >
                <ArrowLeft aria-hidden="true" /> Atrás
              </Button>
            </>
          )}
        </form>
      )}
    </div>
  );
}
