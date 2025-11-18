"use client";

import { useState } from "react";
import SalesChart from "@/components/SalesChart";
import ChartControls from "@/components/ChartControls";
import { sales2022, sales2023, sales2024 } from "@/data/sales.mock";

export default function Dashboard() {
  const [year, setYear] = useState(2024);
  const [chartType, setChartType] = useState("bar");

  const data = year === 2024 ? sales2024 : year === 2023 ? sales2023 : sales2022;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Sales Dashboard</h1>

      <ChartControls
        year={year}
        setYear={setYear}
        chartType={chartType}
        setChartType={setChartType}
      />

      <div className="bg-white p-6 shadow rounded">
        <SalesChart data={data} type={chartType} />
      </div>
    </div>
  );
}
