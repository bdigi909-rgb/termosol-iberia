export type ClimateZone = "C" | "D" | "E";
export type YearBand = "pre1978" | "1979_2006" | "post2007";

export interface CalculatorState {
  zone: ClimateZone;
  yearBand: YearBand;
  surface: number;
  kwh: number;
  interacted: boolean;
}

// Official RES022 VAUZ values (kWh/m²) from MITECO CAE catalog (BOE 6/6/2026)
export const VAUZ_TABLE: Record<ClimateZone, Record<YearBand, number>> = {
  C: { pre1978: 70, "1979_2006": 60, post2007: 60 },
  D: { pre1978: 125, "1979_2006": 100, post2007: 100 },
  E: { pre1978: 150, "1979_2006": 130, post2007: 100 },
};

export function calculateEstimatedKwh(
  zone: ClimateZone,
  yearBand: YearBand,
  surface: number,
): number {
  return surface * VAUZ_TABLE[zone][yearBand];
}

export function formatKwh(value: number): string {
  return new Intl.NumberFormat("es-ES").format(value);
}