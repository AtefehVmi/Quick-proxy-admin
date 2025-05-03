"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useSearchParams } from "next/navigation";
import Chart from "../Dashboard/Chart/ChartTemplate";

const COLORS = [
	"#AFE2FF",
	"#75CDFF",
	"#2FB4FF",
	"#0097EC",
	"#0274E7",
	"#0056AD",
	"#003367",
	"#AF19FF",
];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
	cx,
	cy,
	midAngle,
	innerRadius,
	outerRadius,
	percent,
	index,
}) => {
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

const LastPageChart = ({ data }) => {
	const [width, setWidth] = useState(0);
	const [chartData, setChartData] = useState([]);
	const containerRef = useRef(null);

	const searchParams = useSearchParams();
	const span = searchParams.get("span") || "month";

	const total = Object.entries(data).reduce((acc, [key, value]) => {
		return acc + value;
	}, 0);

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
	}, [setWidth]);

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
			className="w-full h-full  rounded-10 bg-white border grow relative pr-10"
		>
			<div className="border-b border-b-borderGray flex items-center py-6 px-4">
				<h2 className="text-blackText font-medium">Last Page Before Signup</h2>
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
				<div className="basis-1/2">
					<div className="bg-[#F9F9F9] rounded py-1 px-3">
						<p className="leading-8 text-textGrey">Last Visited Page</p>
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
									<p className="grow max-w-md text-ellipsis overflow-hidden">
										{key}
									</p>
									<p className="font-medium">{value}</p>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
};

export default LastPageChart;
