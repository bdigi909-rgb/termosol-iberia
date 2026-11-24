import { describe, expect, it } from "vitest";
import { calculateEstimatedKwh, formatKwh } from "@/lib/calculator";
import { leadSchema } from "@/components/LeadForm";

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
    tipo_vivienda: "Casa unifamiliar" as const,
    tiene_buhardilla: true,
    consentimiento: true,
  };

  it("accepts valid Spanish mobile and landline numbers and 5-digit postal codes", () => {
    expect(leadSchema.safeParse(validBase).success).toBe(true);
    expect(leadSchema.safeParse({ ...validBase, telefono: "+34 983 123 456" }).success).toBe(true);
  });

  it("rejects invalid phone, invalid postal code, or missing consent", () => {
    expect(leadSchema.safeParse({ ...validBase, telefono: "12345" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validBase, codigo_postal: "99999" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...validBase, consentimiento: false }).success).toBe(false);
  });
});