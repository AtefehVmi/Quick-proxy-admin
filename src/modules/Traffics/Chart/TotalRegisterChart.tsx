"use client";
import React, { useEffect, useState, useRef } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Chart from "@/modules/Dashboard/Chart/ChartTemplate";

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

function TotalRegisterChart({ data }: { data: any }) {
  const [width, setWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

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
    <div ref={containerRef} className="w-full">
      <Chart
        setWidth={setWidth}
        width={width}
        title={"Total Register"}
        data={data}
        prevColor={"#00000"}
        currentColor={"#00000"}
        hasSpan={false}
      >
        <AreaChart
          width={width}
          height={400}
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="change_date"
            tickFormatter={(dateStr) => {
              const date = new Date(dateStr);
              return date.toLocaleDateString("en-US", { weekday: "short" });
            }}
          />
          <YAxis />
          <Tooltip
            content={<CustomTooltip />}
            formatter={(value) => [`${value}`, "Registers"]}
          />
          <defs>
            <linearGradient id="strokeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(4, 253, 249, 0.8)" />
              <stop offset="100%" stopColor="rgba(4, 253, 249, 0)" />
            </linearGradient>
            <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(4, 253, 249, 0.1)" />
              <stop offset="100%" stopColor="rgba(4, 253, 249, 0)" />
            </linearGradient>
          </defs>
          <Area
            dataKey="total_change"
            stroke="url(#strokeGradient)"
            strokeWidth={2}
            fill="url(#fillGradient)"
          />
        </AreaChart>
      </Chart>
    </div>
  );
}

export default TotalRegisterChart;
