"use client";
import { useEffect, useState, useRef, useMemo } from "react";
import {
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  LineChart,
  Line,
} from "recharts";
import Chart from "./ChartTemplate";
import { getSignUps, getSold } from "@/services/Api";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

type ChartItem = {
  date: string | number;
  total_sales: number;
};

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: any;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black-border px-4 py-2 shadow-lg text-sm">
        <p className="font-semibold text-gray-100">{label}</p>
        <p className="text-primary-400">
          {payload[0].value} <span className="text-gray-100">Sales</span>
        </p>
      </div>
    );
  }

  return null;
};

const ProductSalesChart = () => {
  const [width, setWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const span = searchParams.get("span") ?? "month";

  const { data: totalSales } = useQuery({
    queryKey: QUERY_KEYS.SOLD,
    queryFn: () => getSold(),
  });

  const chartData: ChartItem[] = useMemo(() => {
    if (!totalSales) return [];

    let raw = [...totalSales].reverse();

    let mapped = raw.map(
      (v: { change_date: string; total_change: number }) => ({
        date: v.change_date,
        total_sales: v.total_change,
      })
    );

    if (span === "year" || span === "past_year") {
      mapped = mapped.map((v) => {
        const monthIndex = new Date(v.date).getMonth();
        return { ...v, date: months[monthIndex] };
      });
    } else if (span === "past_day") {
      mapped = mapped.map((v) => {
        const hour = new Date(v.date).getHours();
        return { ...v, date: hour > 12 ? `${hour - 12} PM` : `${hour} AM` };
      });
    }

    return mapped;
  }, [totalSales, span]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth - 10);
      }
    };
    window.addEventListener("resize", updateWidth);
    updateWidth();
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      <Chart
        setWidth={setWidth}
        width={width}
        hasSpan={true}
        yAxisKey="total_sales"
        yAxisPreUnit=""
        title="Product Sales"
        data={chartData}
        prevColor="#000"
        currentColor="#029895"
      >
        <LineChart
          width={width}
          height={400}
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip
            content={<CustomTooltip />}
            formatter={(value) => [`${value}`, "Total Sales"]}
            cursor={{ stroke: "#029895", strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="total_sales"
            name="Total Sales"
            stroke="#04FDF9"
            strokeWidth={2}
            activeDot={{ r: 6 }}
            unit="$"
            dot={{ r: 4 }}
          />
        </LineChart>
      </Chart>
    </div>
  );
};

export default ProductSalesChart;
