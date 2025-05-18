"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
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
          {payload[0].value} <span className="text-gray-100">Registers</span>
        </p>
      </div>
    );
  }

  return null;
};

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

  const chartData = (totalSignups || []).map((entry: any) => {
    const date = new Date(entry.change_date);
    let label;

    if (span === "year" || span === "past_year") {
      label = months[date.getMonth()];
    } else if (span === "past_day") {
      const hour = date.getHours();
      label =
        hour === 0 ? "12 AM" : hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
    } else {
      label = date.toLocaleDateString();
    }

    return {
      date: label,
      user_count: entry.total_change,
    };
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

  return (
    <div ref={containerRef} className="w-full h-full">
      <Chart
        setWidth={setWidth}
        width={width}
        title="Total Signups"
        yAxisKey="user_count"
        yAxisPostUnit=" users"
        data={chartData}
        prevColor="#00000"
        currentColor="#00000"
      >
        <LineChart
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
          <Tooltip
            content={<CustomTooltip />}
            formatter={(value) => [`${value}`, "Registers"]}
          />
          <Legend formatter={() => "Registers"} />
          <Line
            type="monotone"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            dataKey="user_count"
            fill="#36FDFA"
            stroke="#36FDFA"
          />
        </LineChart>
      </Chart>
    </div>
  );
}

export default TotalUsersChart;
