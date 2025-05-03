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
} from "recharts";
import { useSearchParams } from "next/navigation";

const CpcReferrerChart = ({ data }) => {
	const [width, setWidth] = useState(0);
	const [chartData, setChartData] = useState([]);
	const containerRef = useRef(null);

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
		const modified = Object.entries(data).map(([key, value]) => {
			if (value <= 1) return;
			return {
				name: key,
				value,
			};
		});

		setChartData(modified);
	}, [data]);

	return (
		<div
			ref={containerRef}
			className="w-full h-full rounded-10 bg-white border grow"
		>
			<div className="border-b border-b-borderGray flex items-center py-6 px-4">
				<h2 className="text-blackText font-medium">CPC Referrer</h2>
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
						<Tooltip />
					</BarChart>
				</div>
			</div>
		</div>
	);
};

export default CpcReferrerChart;
