export type RfMonth = { m: string; v: number; forecast: boolean };

/* Sample revenue in lakh rupees. Nov to Apr recorded, May to Aug estimated. */
export const RF_MONTHS: RfMonth[] = [
  { m: "Nov", v: 3.8, forecast: false },
  { m: "Dec", v: 4.1, forecast: false },
  { m: "Jan", v: 4.0, forecast: false },
  { m: "Feb", v: 4.6, forecast: false },
  { m: "Mar", v: 4.9, forecast: false },
  { m: "Apr", v: 5.3, forecast: false },
  { m: "May", v: 5.5, forecast: true },
  { m: "Jun", v: 5.8, forecast: true },
  { m: "Jul", v: 6.0, forecast: true },
  { m: "Aug", v: 6.3, forecast: true },
];

export const RF_MAX = 7;

export const lakh = (v: number) => `\u20b9${v.toFixed(1)}L`;

export const RF_RECORDED_TOTAL = "\u20b926.7L";
export const RF_FORECAST_TOTAL = "\u20b923.6L";

export const RF_PLAN = [
  { name: "New hire, designer", sub: "\u20b990K a month for 4 months", amount: "\u20b93.6L" },
  { name: "Office expansion", sub: "One-time fit-out in July", amount: "\u20b96.0L" },
];