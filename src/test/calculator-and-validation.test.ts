import { describe, expect, it } from "vitest";
import { calculateEstimatedKwh, formatKwh } from "@/lib/calculator";
import {
  calculatorYearAnswer,
  contactSchema,
  LEAD_QUESTIONS,
  leadPayload,
  leadSchema,
} from "@/lib/lead";

describe("RES022 savings calculator", () => {
  it("calculates zone E pre-1978 default (100 m² × 150 = 15.000 kWh/año)", () => {
    expect(calculateEstimatedKwh("E", "pre1978", 100)).toBe(15000);
    expect(formatKwh(15000)).toBe("15.000");
  });

  it("uses official VAUZ values for zones C, D, and E across all year bands", () => {
    expect(calculateEstimatedKwh("C", "pre1978", 100)).toBe(7000);
    expect(calculateEstimatedKwh("C", "1979_2006", 100)).toBe(6000);
    expect(calculateEstimatedKwh("C", "post2007", 100)).toBe(6000);
    expect(calculateEstimatedKwh("D", "pre1978", 80)).toBe(10000);
    expect(calculateEstimatedKwh("D", "1979_2006", 80)).toBe(8000);
    expect(calculateEstimatedKwh("D", "post2007", 80)).toBe(8000);
    expect(calculateEstimatedKwh("E", "1979_2006", 50)).toBe(6500);
    expect(calculateEstimatedKwh("E", "post2007", 50)).toBe(5000);
  });
});

describe("Spanish lead form validation", () => {
  const validBase = {
    nombre: "Carlos García",
    telefono: "612 345 678",
    codigo_postal: "47001",
    municipio: "Valladolid",
    tipo_vivienda: "Casa unifamiliar" as const,
    es_propietario: "Sí",
    tiene_desvan: "Sí",
    acceso_desvan: "Trampilla",
    aislamiento_existente: "No",
    anio_construccion: "Antes de 1979",
    superficie_desvan: "50 – 100 m²",
    calefaccion: "Gas",
    horario_llamada: "Mañana",
    consentimiento: true,
  };

  it("accepts valid Spanish mobile and landline numbers and 5-digit postal codes", () => {
    expect(leadSchema.safeParse(validBase).success).toBe(true);
    expect(leadSchema.safeParse({ ...validBase, telefono: "+34 983 123 456" }).success).toBe(true);
  });

  it("rejects invalid phone, invalid postal code, or missing consent", () => {
    expect(leadSchema.safeParse({ ...validBase, telefono: "12345" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validBase, codigo_postal: "4700" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validBase, codigo_postal: "47a01" }).success).toBe(false);
  });

  it("follows the RES022 qualification sheet (municipio, heating, dwelling type, email)", () => {
    expect(leadSchema.safeParse({ ...validBase, telefono: "066470678" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validBase, municipio: "" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validBase, calefaccion: "Sin calefacción" }).success).toBe(true);
    expect(
      leadSchema.safeParse({ ...validBase, tipo_vivienda: "Local u oficina (no es vivienda)" }).success,
    ).toBe(true);
    expect(leadSchema.safeParse({ ...validBase, email: "" }).success).toBe(true);
    expect(leadSchema.safeParse({ ...validBase, email: "carlos@correo.es" }).success).toBe(true);
    expect(leadSchema.safeParse({ ...validBase, email: "carlos@" }).success).toBe(false);
  });

  it("only accepts postal codes from Castilla y León provinces", () => {
    for (const cp of ["05001", "09001", "24001", "34001", "37001", "40001", "42001", "47001", "49001"]) {
      expect(leadSchema.safeParse({ ...validBase, codigo_postal: cp }).success).toBe(true);
    }
    for (const cp of ["28001", "08001", "41001", "45001"]) {
      expect(leadSchema.safeParse({ ...validBase, codigo_postal: cp }).success).toBe(false);
    }
    expect(leadSchema.safeParse({ ...validBase, consentimiento: false }).success).toBe(false);
  });

  it("validates contact details before any qualification answers are supplied", () => {
    expect(
      contactSchema.safeParse({
        nombre: "Carlos García",
        telefono: "612345678",
        codigo_postal: "47001",
    municipio: "Valladolid",
      }).success,
    ).toBe(true);
    expect(
      contactSchema.safeParse({ nombre: "", telefono: "123", codigo_postal: "4700" }).success,
    ).toBe(false);
  });

  it.each(LEAD_QUESTIONS)("requires one allowed answer for $name", ({ name, options }) => {
    expect(leadSchema.safeParse({ ...validBase, [name]: undefined }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validBase, [name]: "invalid answer" }).success).toBe(false);
    for (const option of options)
      expect(leadSchema.safeParse({ ...validBase, [name]: option }).success).toBe(true);
  });

  it.each([
    ["pre1978", "Antes de 1979"],
    ["1979_2006", "1979 – 2006"],
    ["post2007", "Después de 2006"],
  ] as const)("maps calculator year %s to the matching form answer", (yearBand, answer) => {
    const state = { zone: "E" as const, yearBand, surface: 100, kwh: 15000, interacted: true };
    expect(calculatorYearAnswer(state)).toBe(answer);
    expect(calculatorYearAnswer({ ...state, interacted: false })).toBeUndefined();
  });

  it("sends all qualification fields with calculator data only when used", () => {
    const parsed = leadSchema.parse(validBase);
    const state = {
      zone: "E" as const,
      yearBand: "pre1978" as const,
      surface: 100,
      kwh: 15000,
      interacted: true,
    };
    const payload = leadPayload(parsed, state);
    expect(payload).toEqual({
      nombre: "Carlos García",
      telefono: "612 345 678",
      codigo_postal: "47001",
      municipio: "Valladolid",
      email: null,
      es_propietario: "Sí",
      tipo_vivienda: "Casa unifamiliar",
      tiene_desvan: "Sí",
      acceso_desvan: "Trampilla",
      aislamiento_existente: "No",
      anio_construccion: "Antes de 1979",
      superficie_desvan: "50 – 100 m²",
      calefaccion: "Gas",
      horario_llamada: "Mañana",
      zona_estimada: "E",
      superficie: 100,
      kwh_estimado: 15000,
      source: "landing",
    });
    expect(leadPayload(parsed, { ...state, interacted: false })).toMatchObject({
      zona_estimada: null,
      superficie: null,
      kwh_estimado: null,
    });
  });
});
