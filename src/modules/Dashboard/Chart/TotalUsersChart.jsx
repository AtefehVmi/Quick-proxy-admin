"use client";
import React, { useEffect, useState, useRef, useDebugValue } from "react";
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	Legend,
} from "recharts";
import Chart from "./ChartTemplate";
import useFetch from "@/hooks/useFetch";
import { usersChart } from "@/services/Api";
import {
	useParams,
	usePathname,
	useRouter,
	useSearchParams,
} from "next/navigation";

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
	const [chartData, setChartData] = useState([]);
	const [change, setChange] = useState(undefined);
	const { data, loading, error, fetch } = useFetch(usersChart, false);
	const searchParams = useSearchParams();
	const span = searchParams.get("span") || "month";
	const [width, setWidth] = useState(0);
	const containerRef = useRef(null);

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
				data = data?.map((v) => ({ ...v, date: months[v.date - 1] }));
			} else if (span === "past_day") {
				data = data?.map((v) => ({
					...v,
					date: v.date > 12 ? `${v.date - 12} PM` : `${v.date} AM`,
				}));
			}
			setChartData(data);
			setChange(res?.change);
		});
	}, [searchParams]);

	return (
		<div ref={containerRef} className="w-full h-full">
			<Chart
				setWidth={setWidth}
				width={width}
				hasBg={true}
				title={"Total Registers"}
				yAxisKey={"user_count"}
				yAxisPostUnit={" users"}
				data={chartData}
				change={change}
				prevColor={"#00000"}
				currentColor={"#00000"}
			>
				<AreaChart
					width={width}
					height={480}
					data={chartData}
					margin={{
						top: 10,
						right: 30,
						left: 0,
						bottom: 0,
					}}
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
