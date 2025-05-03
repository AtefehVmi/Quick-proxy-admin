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

function TotalSalesChart({ data }) {
	const [width, setWidth] = useState(0);
	const containerRef = useRef(null);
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

	return (
		<div ref={containerRef} className="w-full">
			<Chart
				setWidth={setWidth}
				width={width}
				hasBg={true}
				title={"Total Deposits"}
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
					<XAxis dataKey="date" />
					<YAxis />
					<Tooltip formatter={(value) => [`${value}`, "Deposits($)"]} />
					<defs>
						<linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="rgba(86, 92,0, 0.1)" />
							<stop offset="100%" stopColor="rgba(255, 92, 0, 0)" />
						</linearGradient>
					</defs>
					<Area
						type="monotone"
						dataKey="total_amount"
						stroke="#FF5C00"
						fill="url(#orangeGradient)"
					/>
				</AreaChart>
			</Chart>
		</div>
	);
}

export default TotalSalesChart;
