export type YearData = { month: string; sales: number }[];

export const sales2024: YearData = [
  { month: "Jan", sales: 12000 },
  { month: "Feb", sales: 15000 },
  { month: "Mar", sales: 18000 },
  { month: "Apr", sales: 17000 },
  { month: "May", sales: 21000 },
  { month: "Jun", sales: 25000 },
  { month: "Jul", sales: 23000 },
  { month: "Aug", sales: 24000 },
  { month: "Sep", sales: 22000 },
  { month: "Oct", sales: 26000 },
  { month: "Nov", sales: 30000 },
  { month: "Dec", sales: 32000 }
];

export const sales2023 = sales2024.map((d) => ({
  month: d.month,
  sales: Math.round(d.sales * 0.85)
}));

export const sales2022 = sales2024.map((d) => ({
  month: d.month,
  sales: Math.round(d.sales * 0.70)
}));
