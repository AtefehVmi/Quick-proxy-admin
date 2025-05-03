"use client";
import { useEffect, useState, useCallback, ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Select } from "@/components";
import IncreaseIcon from "public/icons/increase.svg";
import DecreaseIcon from "public/icons/downtrend.svg";
import Image from "next/image";

type OptionType = {
  label: string;
  value: string;
};

type ChartTemplateProps = {
  children: ReactNode;
  setWidth: (width: number) => void;
  isLoading?: boolean;
  width: number;
  change?: number;
  title: string;
  data: any[]; // if you have chart data type, you can replace `any[]`
  prevColor?: string;
  currentColor?: string;
  subtitle?: string;
  yAxisKey?: string;
  yAxisPreUnit?: string;
  yAxisPostUnit?: string;
  hasSpan?: boolean;
};

const options: OptionType[] = [
  { label: "Month to Date", value: "month" },
  { label: "Year to Date", value: "year" },
  { label: "Past 24 Hours", value: "past_day" },
  { label: "Past Week", value: "past_week" },
  { label: "Past Month", value: "past_month" },
  { label: "Past Year", value: "past_year" },
];

const ChartTemplate = ({
  children,
  setWidth,
  isLoading,
  width,
  change,
  title,
  data,
  prevColor,
  currentColor,
  subtitle,
  yAxisKey,
  yAxisPreUnit,
  yAxisPostUnit,
  hasSpan = true,
}: ChartTemplateProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const querySpan = searchParams.get("span") || "month";

  const [span, setSpan] = useState<OptionType | null>(
    options.find((opt) => opt.value === querySpan) || null
  );
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    const spanParam = searchParams.get("span") || "month";
    const option = options.find((opt) => opt.value === spanParam);
    setSpan(option || null);
  }, [searchParams]);

  const handleChangeDuration = (selectedOption: OptionType | null) => {
    if (selectedOption) {
      setSpan(selectedOption);
      router.push(`/?span=${selectedOption.value}`);
    }
  };

  const renderChange = (change?: number) => {
    if (!change) return <></>;

    if (change > 0) {
      return (
        <div className="flex items-center gap-0.5 text-sm font-light bg-black-2 text-green-500 px-1.5 py-1">
          {change.toFixed(0)}%
          <IncreaseIcon />
        </div>
      );
    }
    return (
      <div className="flex items-center gap-0.5 text-sm font-light bg-black-2 text-red-500 px-1.5 py-1">
        {change.toFixed(0)}%
        <DecreaseIcon />
      </div>
    );
  };

  const handleResize = useCallback(() => {
    const { innerWidth } = window;
    if (innerWidth <= 400) {
      setWidth(300);
    } else if (innerWidth >= 1850) {
      setWidth(500);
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
  }, [setWidth]);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  useEffect(() => {
    if (yAxisKey && data.length) {
      setTotal(() =>
        data.map((item) => item[yAxisKey]).reduce((prev, curr) => prev + curr)
      );
    }
  }, [yAxisKey, span, data?.length]);

  return (
    <div className="bg-black-2 w-full h-full grow relative">
      <div className="flex flex-col gap-5">
        <div className="p-5 w-full flex flex-col md:flex-row gap-4 md:gap-0 justify-between md:items-center border-b border-black-border">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg md:text-base text-grey-600">{title}</h2>
              {renderChange(change)}
            </div>
            {subtitle ? (
              <p>{subtitle}</p>
            ) : (
              total && (
                <p>
                  {yAxisPreUnit}
                  {total?.toLocaleString()}
                  {yAxisPostUnit}
                </p>
              )
            )}
          </div>
          {hasSpan && (
            <div className="flex flex-col sm:flex-row justify-between gap-2.5">
              <Select
                options={options}
                value={span}
                onChange={handleChangeDuration}
                name={""}
              />
            </div>
          )}
        </div>
      </div>

      <div className="pt-12 text-xs">{children}</div>
      {data?.length === 0 && (
        <p className="text-white font-bold absolute left-1/2 top-1/2 transform -translate-x-1/2">
          No data available
        </p>
      )}
    </div>
  );
};

export default ChartTemplate;
