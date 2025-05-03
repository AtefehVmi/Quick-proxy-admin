"use client";
import React, { useEffect, useState, useRef } from "react";
import {
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  ReferenceLine,
  Legend,
  Area,
} from "recharts";
import Chart from "./ChartTemplate";
import useFetch from "@/hooks/useFetch";
import { salesChart } from "@/services/Api";
import { useSearchParams } from "next/navigation";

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
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [change, setChange] = useState<number | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { data, loading, error, fetch } = useFetch(salesChart, false);

  const searchParams = useSearchParams();
  const span = searchParams.get("span") || "month";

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

  useEffect(() => {
    fetch(span).then((res) => {
      let data = res?.data?.reverse() ?? [];
      if (span === "year" || span === "past_year") {
        data = data?.map((v: { date: number }) => ({
          ...v,
          date: months[v.date - 1],
        }));
      } else if (span === "past_day") {
        data = data?.map((v: { date: number }) => ({
          ...v,
          date: v.date > 12 ? `${v.date - 12} PM` : `${v.date} AM`,
        }));
      }
      setChartData(data);
      setChange(res?.change);
    });
  }, [span]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <Chart
        setWidth={setWidth}
        width={width}
        hasSpan={true}
        yAxisKey={"total_purchases"}
        yAxisPreUnit={"$"}
        title={"Total Deposits"}
        change={change}
        data={chartData}
        prevColor={"#00000"}
        currentColor={"#00000"}
      >
        <AreaChart
          width={width}
          height={480}
          data={chartData}
          margin={{
            top: 10,
            right: 5,
            left: 0,
            bottom: 0,
          }}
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
          <YAxis
            yAxisId="right"
            orientation="right"
            tickCount={8}
            domain={[0, "dataMax + 2"]}
            axisLine={false}
            tickLine={true}
            tick={false}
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
            yAxisId="right"
            type="monotone"
            dataKey="total_quantity"
            stroke="#9BFEFD"
            fill="none"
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
