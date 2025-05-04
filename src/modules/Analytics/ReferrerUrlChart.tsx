"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  CartesianGrid,
  Bar,
  XAxis,
  YAxis,
  TooltipProps,
} from "recharts";
import { useSearchParams } from "next/navigation";
import {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";

type ReferrerUrlChartProps = {
  data: Record<string, number>;
};

type ChartDataItem = {
  name: string;
  fullUrl: string;
  value: number;
};

const CustomTooltip = ({
  active,
  payload,
}: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload as ChartDataItem;
    return (
      <div
        className="custom-tooltip"
        style={{
          background: "#fff",
          padding: "10px",
          border: "1px solid #ccc",
        }}
      >
        <p>
          <strong>URL:</strong> {item.fullUrl}
        </p>
        <p>
          <strong>Count:</strong> {item.value}
        </p>
      </div>
    );
  }
  return null;
};

const ReferrerUrlChart: React.FC<ReferrerUrlChartProps> = ({ data }) => {
  const [width, setWidth] = useState<number>(0);
  const [chartData, setChartData] = useState<ChartDataItem[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const searchParams = useSearchParams();
  const span = searchParams.get("span") || "month";

  const handleResize = useCallback(() => {
    const { innerWidth } = window;
    if (innerWidth <= 400) {
      setWidth(300);
    } else if (innerWidth >= 1850) {
      setWidth(780);
    } else if (innerWidth >= 1536) {
      setWidth(600);
    } else if (innerWidth >= 1280) {
      setWidth(525);
    } else if (innerWidth > 1024) {
      setWidth(420);
    } else if (innerWidth === 1024) {
      setWidth(330);
    } else if (innerWidth > 640) {
      setWidth(400);
    } else {
      setWidth(370);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth);
      }
    };
    window.addEventListener("resize", updateWidth);
    updateWidth();
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    const extractDomain = (url: string) => {
      try {
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
          const cleanedUrl = url.split("//")[1];
          return cleanedUrl || "Null";
        }

        const hostname = new URL(url).hostname;
        const websiteName = hostname.replace(/^www\./, "").split(".")[0];
        return websiteName;
      } catch {
        return "Null";
      }
    };

    const modified: ChartDataItem[] = Object.entries(data)
      .map(([key, value]) => ({
        name: extractDomain(key),
        fullUrl: key,
        value,
      }))
      .filter((obj) => obj.fullUrl !== "null");

    setChartData(modified);
  }, [data]);

  return (
    <div ref={containerRef} className="w-full h-full bg-black-2 grow">
      <div className="border-b border-black-border flex items-center py-6 px-4">
        <h2 className="text-grey-700 font-medium">Referrer URL</h2>
      </div>
      <div className="flex relative items-center justify-center pt-6">
        <div>
          <BarChart width={width} height={310} data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              angle={-50}
              textAnchor="end"
              interval={0}
              height={70}
              fontSize={12}
            />
            <YAxis axisLine={false} />
            <Bar dataKey={"value"} fill="#007FFF" />
            <Tooltip content={<CustomTooltip />} />
          </BarChart>
        </div>
      </div>
    </div>
  );
};

export default ReferrerUrlChart;
