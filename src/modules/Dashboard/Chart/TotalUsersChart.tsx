"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import Chart from "./ChartTemplate";
import { getSignUps } from "@/services/Api";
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

function TotalUsersChart() {
  const [width, setWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const span = searchParams.get("span") || "month";

  const {
    data: totalSignups,
    isLoading,
    error,
  } = useQuery({
    queryKey: QUERY_KEYS.SIGN_UPS,
    queryFn: () => getSignUps(),
  });

  const chartData = (totalSignups?.data || []).map((entry: any) => {
    if (span === "year" || span === "past_year") {
      return {
        ...entry,
        date: months[entry.date - 1],
      };
    } else if (span === "past_day") {
      return {
        ...entry,
        date: entry.date > 12 ? `${entry.date - 12} PM` : `${entry.date} AM`,
      };
    }
    return entry;
  });

  const change = totalSignups?.change;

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
        title="Total Registers"
        yAxisKey="user_count"
        yAxisPostUnit=" users"
        data={chartData}
        change={change}
        prevColor="#00000"
        currentColor="#00000"
      >
        <AreaChart
          width={width}
          height={480}
          data={chartData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" />
          <YAxis
            tickCount={6}
            domain={[0, "dataMax + 1"]}
            axisLine={true}
            tickLine={true}
          />
          <Tooltip formatter={(value) => [`${value}`, "Registers"]} />
          <defs>
            <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(86, 111, 248, 0.1)" />
              <stop offset="100%" stopColor="rgba(86, 111, 248, 0)" />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="user_count"
            stroke="#566FF8"
            fill="none"
          />
          <Legend formatter={() => "Registers"} />
        </AreaChart>
      </Chart>
    </div>
  );
}

export default TotalUsersChart;
