"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";
import {
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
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

const TotalDepositsChart = () => {
  const [width, setWidth] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const searchParams = useSearchParams();
  const span = searchParams.get("span") || "month";

  const { data: depositsData } = useQuery({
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
    let raw = depositsData?.data?.reverse() ?? [];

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
        return {
          ...v,
          date: months[monthIndex],
        };
      });
    } else if (span === "past_day") {
      mapped = mapped.map((v: any) => {
        const hour = new Date(v.date).getHours();
        return {
          ...v,
          date: hour > 12 ? `${hour - 12} PM` : `${hour} AM`,
        };
      });
    }

    return mapped;
  }, [depositsData, span]);

  const change = depositsData?.change;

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
        <AreaChart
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
            formatter={(value, name) => {
              if (name === "total_purchases") {
                return [`${value}`, "Deposits($)"];
              }
              return [`${value}`, "Deposit Count"];
            }}
          />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="total_purchases"
            stroke="#029895"
            fill="none"
          />
        </AreaChart>
      </Chart>
    </div>
  );
};

export default TotalDepositsChart;
