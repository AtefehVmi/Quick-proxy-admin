"use client";
import { useEffect, useState, useRef } from "react";
import {
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  TooltipProps,
} from "recharts";
import Chart from "./ChartTemplate";
import useFetch from "@/hooks/useFetch";
import { getSold, plansChart } from "@/services/Api";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";

type ChartItem = {
  date: string | number;
  [key: number]: number;
};

const CustomTooltip = ({
  active,
  payload,
  label,
}: TooltipProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    const total = payload.reduce(
      (acc, curr) => acc + (Number(curr.value) || 0),
      0
    );
    const items = payload.filter((item) => item.dataKey !== "total");

    return (
      <div className="custom-tooltip bg-black-border p-4 shadow-lg">
        <p className="label font-bold">{label}</p>
        <ul className="list-none p-0">
          {items.reverse().map((item) => (
            <li key={item.dataKey?.toString()} className="flex items-center">
              <span
                className="block w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: item.color }}
              ></span>
              <span className="mr-2">{item.name}:</span>
              <span>${item.value}</span>
            </li>
          ))}
        </ul>
        <p className="total font-bold mt-2">Total: ${total.toFixed(2)}</p>
      </div>
    );
  }

  return null;
};

const colors = [
  "#026564",
  "#029895",
  "#03CAC7",
  "#04FDF9",
  "#36FDFA",
  "#68FEFB",
  "#9BFEFD",
];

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

const ProductSalesChart = () => {
  const [width, setWidth] = useState(0);
  const [chartData, setChartData] = useState<ChartItem[]>([]);
  const [analytics, setAnalytics] = useState<any>({});
  const searchParams = useSearchParams();
  const span = searchParams.get("span") ?? "month";
  const {
    data: plansData,
    loading,
    error,
    fetch,
  } = useFetch(plansChart, false, {}, span);
  const containerRef = useRef<HTMLDivElement>(null);
  const { data: totalSales } = useQuery({
    queryKey: QUERY_KEYS.SOLD,
    queryFn: () => getSold(),
  });
  console.log(totalSales);

  useEffect(() => {
    fetch(span).then((res) => {
      let data = res?.data;
      if (span === "year" || span === "past_year") {
        data = data?.map((v: any) => ({ ...v, date: months[v.date - 1] }));
      } else if (span === "past_day") {
        data = data?.map((v: any) => ({
          ...v,
          date: v.date > 12 ? `${v.date - 12} PM` : `${v.date} AM`,
        }));
      }
      setChartData(data);
      const analyticsCopy = { ...res };
      delete analyticsCopy.data;
      setAnalytics(analyticsCopy);
    });
  }, [searchParams]);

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

  const areas = [
    { key: 1, color: colors[0], name: "Product 1" },
    { key: 2, color: colors[1], name: "Product 2" },
    { key: 3, color: colors[2], name: "Product 3" },
  ].map(({ key, color, name }) => (
    <Area
      key={key}
      type="monotone"
      dataKey={key}
      name={name}
      stackId="products"
      stroke={color}
      fill={color}
      unit="$"
      activeDot={{ r: 8 }}
    />
  ));

  return (
    <div ref={containerRef} className="w-full h-full">
      <Chart
        setWidth={setWidth}
        width={width}
        change={analytics?.change}
        title="Product Sales"
        data={chartData || []}
        prevColor="#000000"
        currentColor="#000000"
      >
        <AreaChart
          width={width}
          height={400}
          data={chartData || []}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "transparent" }}
          />
          {areas}
        </AreaChart>
      </Chart>
    </div>
  );
};

export default ProductSalesChart;
