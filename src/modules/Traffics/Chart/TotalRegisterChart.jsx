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

function TotalRegisterChart({ data }) {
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

	return (
		<div ref={containerRef} className="w-full">
			<Chart
				setWidth={setWidth}
				width={width}
				hasBg={true}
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
					<XAxis dataKey="date" />
					<YAxis />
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
						stroke="#8884d8"
						fill="url(#purpleGradient)"
					/>
				</AreaChart>
			</Chart>
		</div>
	);
}

export default TotalRegisterChart;
