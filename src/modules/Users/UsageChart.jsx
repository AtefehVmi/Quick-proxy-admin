"use client";
import { Select } from "@/components";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
	Area,
	AreaChart,
	CartesianGrid,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";

const options = [
	{
		label: "Day",
		value: "day",
	},
	{
		label: "Week",
		value: "week",
	},
	{
		label: "Month",
		value: "month",
	},
];

const CustomTooltip = (props) => {
	const { active, payload, label, span } = props;
	if (active && payload && payload.length) {
		const data = payload[0].payload;
		return (
			<div className="rounded-md border border-borderGray bg-white px-3 py-2 text-sm">
				<p className="text-sm">
					{span?.value === "day"
						? new Date(data.timestamp).toLocaleTimeString()
						: new Date(data.timestamp).toLocaleDateString()}
				</p>
				<p className="text-primaryBlue">
					Usage: {(+data.bytes / 1024 / 1024).toFixed(2)} MB
				</p>
				<p>Requests: {data.total_requests.toLocaleString()}</p>
			</div>
		);
	}
};

const UsageChart = ({ usage }) => {
	const [data, setData] = useState();
	const [span, setSpan] = useState("week");
	const [width, setWidth] = useState(0);
	const containerRef = useRef(null);
	const router = useRouter();
	const searchParams = useSearchParams();

	const handleChangeDuration = (option) => {
		setSpan(option);
		router.push(`?span=${option}`);
	};

	const handleResize = useCallback(() => {
		const { innerWidth } = window;
		if (innerWidth <= 400) {
			setWidth(330);
		} else if (innerWidth >= 1850) {
			setWidth(600);
		} else if (innerWidth >= 1536) {
			setWidth(500);
		} else if (innerWidth >= 1280) {
			setWidth(400);
		} else if (innerWidth > 1024) {
			setWidth(370);
		} else if (innerWidth === 1024) {
			setWidth(330);
		} else if (innerWidth > 640) {
			setWidth(400);
		} else {
			setWidth(370);
		}
	}, [setWidth]);

	useEffect(() => {
		const span = searchParams.get("span") || "week";
		const option = options.find((opt) => opt.value === span);
		setSpan(option);
	}, [searchParams]);

	useEffect(() => {
		window.addEventListener("resize", handleResize);
		handleResize();
		return () => window.removeEventListener("resize", handleResize);
	}, [handleResize]);

	useEffect(() => {
		if (usage) {
			setData(usage.usage);
		}
	}, [usage]);

	const formatXAxis = (value) => {
		if (usage?.span === "day") {
			return new Date(value).toLocaleTimeString();
		} else if (usage?.span === "week" || usage?.span === "month") {
			const date = new Date(value);
			return `${date.getMonth()}/${date.getDay()}`; // Month/Day
		}
		return value;
	};

	return (
		<div
			ref={containerRef}
			className="w-full h-full rounded-10 bg-white border grow"
		>
			<div className="border-b border-b-borderGray flex items-center justify-between py-6 px-4">
				<h2 className="text-blackText font-medium">Residential Usage</h2>
				<Select
					options={options}
					value={span}
					onChange={(e) => handleChangeDuration(e.value)}
				/>
			</div>
			<div className="pt-6">
				<AreaChart
					data={data}
					width={width}
					height={290}
					margin={{
						left: 12,
					}}
				>
					<CartesianGrid stroke="#E1E1E1" vertical={false} />
					<XAxis
						width={50}
						dataKey="timestamp"
						stroke="#E1E1E1"
						tick={{ fill: "black", fontSize: 12 }}
						tickFormatter={formatXAxis}
					/>
					<YAxis
						tickCount={6}
						stroke="#3D475C"
						type="number"
						axisLine={false}
						domain={[0, 100]}
						// tickCount={7}
						interval="preserveStartEnd"
						tick={{ fontSize: 12 }}
						tickFormatter={(value) => `${(value / 1024 / 1024).toFixed(2)}`}
					/>
					<Tooltip
						contentStyle={{
							background: "#171D28",
							borderRadius: 6,
							border: "1px solid #3D475C",
						}}
						content={<CustomTooltip span={span} />}
						labelFormatter={(label) => {
							return new Date(label).toLocaleDateString(undefined, {
								year: "numeric",
								month: "short",
								day: "numeric",
							});
						}}
					/>
					<Area type="linear" dataKey="bytes" stroke="#007FFF" fill="none" />
				</AreaChart>
			</div>
		</div>
	);
};

export default UsageChart;
