"use client";

export default function ChartControls({ year, setYear, chartType, setChartType }: any) {
  return (
    <div className="flex gap-4 mb-4 items-center">
      <select
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        className="border px-3 py-2 rounded"
      >
        <option value={2024}>2024</option>
        <option value={2023}>2023</option>
        <option value={2022}>2022</option>
      </select>

      {["bar", "line", "pie"].map((type) => (
        <button
          key={type}
          onClick={() => setChartType(type)}
          className={`px-4 py-2 rounded border ${
            chartType === type ? "bg-indigo-600 text-white" : ""
          }`}
        >
          {type.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
