"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";
import {
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
} from "recharts";
import Chart from "./ChartTemplate";
import { getDeposits } from "@/services/Api";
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

type ChartData = {
  date: string | number;
  total_purchases: number;
  total_quantity: number;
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
          {payload[0].value} <span className="text-gray-100">Deposits</span>
        </p>
      </div>
    );
  }

  return null;
};

const TotalDepositsChart = () => {
  const [width, setWidth] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchParams = useSearchParams();
  const span = searchParams.get("span") || "month";

  const { data: depositsData, isLoading } = useQuery({
    queryKey: QUERY_KEYS.DEPOSITS,
    queryFn: getDeposits,
  });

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

  const chartData: ChartData[] = useMemo(() => {
    let raw = depositsData?.reverse() ?? [];

    let mapped = raw.map(
      (v: { change_date: string; total_change: number }) => ({
        date: v.change_date,
        total_purchases: v.total_change,
        total_quantity: 0,
      })
    );

    if (span === "year" || span === "past_year") {
      mapped = mapped.map((v: any) => {
        const monthIndex = new Date(v.date).getMonth();
        return { ...v, date: months[monthIndex] };
      });
    } else if (span === "past_day") {
      mapped = mapped.map((v: any) => {
        const hour = new Date(v.date).getHours();
        return {
          ...v,
          date:
            hour === 0 ? "12 AM" : hour > 12 ? `${hour - 12} PM` : `${hour} AM`,
        };
      });
    }

    return mapped;
  }, [depositsData, span]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <Chart
        setWidth={setWidth}
        width={width}
        hasSpan={true}
        yAxisKey={"total_purchases"}
        yAxisPreUnit={"$"}
        title={"Total Deposits"}
        data={chartData}
        prevColor={"#00000"}
        currentColor={"#00000"}
      >
        <LineChart
          width={width}
          height={480}
          data={chartData}
          margin={{ top: 10, right: 5, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" />
          <YAxis
            yAxisId="left"
            tickCount={8}
            domain={[0, "dataMax + 10"]}
            axisLine={false}
            tickLine={true}
          />
          <Tooltip
            content={<CustomTooltip />}
            formatter={(value, name) => {
              if (name === "total_purchases") {
                return [`$${value}`, "Deposits"];
              }
              return [`${value}`, "Deposit Count"];
            }}
          />
          <Line
            type="monotone"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            yAxisId="left"
            dataKey="total_purchases"
            fill="#04FDF9"
          />
        </LineChart>
      </Chart>
    </div>
  );
};

export default TotalDepositsChart;
