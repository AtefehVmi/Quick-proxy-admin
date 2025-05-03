"use client";
import { useEffect, useState, useRef } from "react";
import { CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts";
import Chart from "./ChartTemplate";
import useFetch from "@/hooks/useFetch";
import { plansChart } from "@/services/Api";
import PRODUCTS from "@/utils/Products";
import { useSearchParams } from "next/navigation";
import ChangeChip from "@/components/ChangeChip/ChangeChip";

const colors = [
	"#003367",
	"#AFE2FF",
	"#0274E7",
	"#0097EC",
	"#2FB4FF",
	"#75CDFF",
	"#0056AD",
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

const CustomTooltip = ({ active, payload, label }) => {
	if (active && payload && payload.length) {
		const total = payload.reduce((acc, curr) => acc + (curr.value || 0), 0);
		const items = payload.filter((item) => item.dataKey !== "total");

		return (
			<div className="custom-tooltip bg-white p-4 border border-gray-300 rounded shadow-lg">
				<p className="label font-bold">{`${label}`}</p>
				<ul className="list-none p-0">
					{items.reverse().map((item, index) => (
						<li key={item.dataKey} className="flex items-center">
							<span
								className="block w-3 h-3 rounded-full mr-2"
								style={{ backgroundColor: item.fill }}
							></span>
							<span className="mr-2">{item.name}:</span>
							<span>${item.value}</span>
						</li>
					))}
				</ul>
				<p className="total font-bold mt-2">{`Total: $${
					total.toFixed(2) ?? "N/A"
				}`}</p>
			</div>
		);
	}

	return null;
};

const ProductSalesChart = () => {
	const [width, setWidth] = useState(0);
	const [chartData, setChartData] = useState([]);
	const [profit, setProfit] = useState(undefined);
	const [change, setChange] = useState(undefined);
	const [analytics, setAnalytics] = useState({});
	const searchParams = useSearchParams();
	const span = searchParams.get("span") ?? "month";
	const {
		data: plansData,
		loading,
		error,
		fetch,
	} = useFetch(plansChart, false, {}, span);
	const containerRef = useRef(null);

	useEffect(() => {
		fetch(span).then((res) => {
			let data = res?.data;
			if (span === "year" || span === "past_year") {
				data = data?.map((v) => ({ ...v, date: months[v.date - 1] }));
			} else if (span === "past_day") {
				data = data?.map((v) => ({
					...v,
					date: v.date > 12 ? `${v.date - 12} PM` : `${v.date} AM`,
				}));
			}
			setChartData(data);
			const analytics = res;
			delete analytics.data;
			setAnalytics(analytics);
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

	const bars = [
		{ key: 1, color: colors[0], name: PRODUCTS[1] },
		{ key: 2, color: colors[1], name: PRODUCTS[2] },
		{ key: 3, color: colors[2], name: PRODUCTS[3] },
		{ key: 5, color: colors[3], name: PRODUCTS[5] },
		{ key: 6, color: colors[4], name: PRODUCTS[6] },
		{ key: 7, color: colors[5], name: PRODUCTS[7] },
		{ key: 8, color: colors[6], name: PRODUCTS[8] },
	].map(({ key, color, name }) => (
		<Bar
			key={key}
			dataKey={key}
			name={name}
			stackId="plans"
			fill={color}
			unit={"$"}
		/>
	));

	return (
		<div ref={containerRef} className="w-full h-full">
			<Chart
				setWidth={setWidth}
				width={width}
				hasBg={true}
				change={analytics?.change}
				title={"Product Sales"}
				data={chartData || []}
				prevColor={"#00000"}
				currentColor={"#00000"}
			>
				<BarChart
					width={width}
					height={400}
					data={chartData || []}
					margin={{
						top: 20,
						right: 30,
						left: 20,
						bottom: 5,
					}}
					barSize={60}
				>
					<CartesianGrid strokeDasharray="3 3" vertical={false} />
					<XAxis dataKey="date" />
					<YAxis />
					<Tooltip
						content={<CustomTooltip />}
						cursor={{ fill: "transparent" }}
					/>
					<CustomTooltip />
					{bars}
				</BarChart>
			</Chart>
		</div>
	);
};

export default ProductSalesChart;
