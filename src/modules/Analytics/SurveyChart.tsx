"use client";
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  RefObject,
} from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { useSearchParams } from "next/navigation";

const COLORS = [
  "#2FB4FF",
  "#0097EC",
  "#0274E7",
  "#0056AD",
  "#003367",
  "#AF19FF",
];

const RADIAN = Math.PI / 180;

type LabelProps = {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
  index: number;
};

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: LabelProps) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

type SurveyData = Record<string, number>;

type SurveyChartProps = {
  data: SurveyData;
};

const SurveyChart: React.FC<SurveyChartProps> = ({ data }) => {
  const [width, setWidth] = useState<number>(0);
  const [chartData, setChartData] = useState<{ name: string; value: number }[]>(
    []
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const span = searchParams.get("span") || "month";

  const total = Object.values(data).reduce((acc, value) => acc + value, 0);

  const handleResize = useCallback(() => {
    const { innerWidth } = window;
    if (innerWidth <= 400) {
      setWidth(300);
    } else if (innerWidth >= 1850) {
      setWidth(400);
    } else if (innerWidth >= 1536) {
      setWidth(400);
    } else if (innerWidth >= 1280) {
      setWidth(400);
    } else if (innerWidth > 1024) {
      setWidth(330);
    } else if (innerWidth === 1024) {
      setWidth(300);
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
    const surveyChartData = Object.entries(data).map(([name, value]) => ({
      name,
      value,
    }));
    setChartData(surveyChartData);
  }, [data]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-black-2 grow relative pr-10"
    >
      <div className="border-b border-black-border flex items-center py-6 px-4">
        <h2 className="text-grey-700">Survey Answers</h2>
      </div>
      <div className="flex items-center">
        <PieChart width={350} height={350}>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={125}
            innerRadius={60}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
        <div className="grow">
          <div className="bg-black py-1 px-3">
            <p className="leading-8 text-grey-100">
              Where did you find RESI.GG from?
            </p>
          </div>
          <div className="pt-6 pl-2 flex flex-col gap-3">
            {Object.entries(data).map(([key, value], index) => {
              return (
                <div className="flex gap-2 items-center text-sm" key={key}>
                  <div
                    className="w-2.5 h-2.5"
                    style={{
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  ></div>
                  <p className="grow">{key}</p>
                  <p className="font-medium">
                    {total ? ((value * 100) / total).toFixed(2) : 0} %
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyChart;
