"use client";
import TotalRegisterChart from "@/modules/Traffics/Chart/TotalRegisterChart";
import TotalSalesChart from "@/modules/Traffics/Chart/TotalSalesChart";
import totalUsersIcon from "/public/img/dashboard/total-users.svg";
import totalIncomIcon from "/public/img/dashboard/total-income.svg";
import OverviewCard from "@/modules/Dashboard/OverviewCard";
import { act, useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import useFetch from "@/hooks/useFetch";
import { getCodeAnalytics, getSurveyAnalytics } from "@/services/Api";
import CreatableSelect from "@/components/CreatableSelect";
import { ToggleButton } from "@/components";
import cn from "@/utils/cn";

const ReferrerAnalyticsView = ({ codes, answers, activeCode }) => {
	const [code, setCode] = useState(activeCode);
	const [data, setData] = useState([]);
	const [type, setType] = useState("referrer");
	const { data: codeData, fetch } = useFetch(getCodeAnalytics, false);
	const { data: answersData, fetch: fetchAnswers } = useFetch(
		getSurveyAnalytics,
		false
	);
	const router = useRouter();

	const types = ["referrer", "survey"];

	useEffect(() => {
		setCode("");
	}, [type]);

	useEffect(() => {
		if (code) {
			router.push(`?code=${code}`);
			if (type === "referrer") {
				fetch(code);
			} else {
				fetchAnswers(code);
			}
		}
	}, [code]);

	useEffect(() => {
		if (type === "referrer") {
			setData(codeData);
		} else {
			setData(answersData);
		}
	}, [answersData, codeData]);

	const overviews = [
		{
			title: "Total Registers",
			icon: totalUsersIcon,
			amount: data?.total_signups ?? 0,
		},
		{
			title: "Total Deposits",
			icon: totalIncomIcon,
			amount: `$${data?.total_orders ?? 0}`,
		},
	];

	const options = codes?.map((code) => ({ value: code, label: code }));
	const answersOptions = answers?.map((answer) => ({
		value: answer,
		label: answer,
	}));

	const selectedOption = useMemo(() => ({ value: code, label: code }), [code]);

	const handleChange = (option) => {
		if (option) {
			setCode(option.value);
		}
	};

	const chartPurchaseData = useMemo(() => {
		if (data?.purchases_series) {
			if (data?.purchases_series.length === 1) {
				const temp = [];
				const lastDate = new Date(data?.purchases_series[0]?.date).getTime();
				for (let i = 7; i >= 1; --i) {
					temp.push({
						date: new Date(
							lastDate - i * 24 * 60 * 60 * 1000
						).toLocaleDateString(),
						order_count: 0,
						total_amount: 0,
					});
				}
				temp.push(data?.purchases_series[0]);
				return temp;
			} else return [...data?.purchases_series].reverse();
		} else return [];
	}, [data?.purchases_series?.length]);

	const chartSignUpData = useMemo(() => {
		if (data?.signups_series) {
			if (data?.signups_series.length === 1) {
				const temp = [];
				const lastDate = new Date(data.signups_series[0]?.date).getTime();
				for (let i = 7; i >= 1; --i) {
					temp.push({
						date: new Date(
							lastDate - i * 24 * 60 * 60 * 1000
						).toLocaleDateString(),
						user_count: 0,
					});
				}
				temp.push(data.signups_series[0]);
				return temp;
			} else return [...data?.signups_series].reverse();
		} else return [];
	}, [data?.signups_series?.length]);

	return (
		<div className="w-full px-2.5 md:px-5 flex-col gap-5 my-5">
			<div className="grid grid-cols-12 gap-5">
				<div className="col-span-12 bg-white rounded-10 border border-borderGray flex flex-col p-5 gap-4">
					<div>
						<p className="text-18 font-medium text-blackText pb-1.5">
							Detailed Analytics Overview
						</p>
						<p className="text-sm text-blackText/70">
							Type the code here, or select one from the list of available
							codes. You can use regex, for example: &quot;gads.*&quot; will
							fetch all codes starting with &quot;gads&quot;.
							<br />
							Select the type from below, &quot;Survey&quot; will search in user
							survery answer, &quot;Referrer&quot; will search in CPC Referrer
							values.
						</p>
					</div>
					<div className="flex w-min border rounded-md">
						{types.map((name) => (
							<button
								key={name}
								onClick={() => setType(name)}
								className={cn(
									"py-2 px-3 odd:border-r",
									type === name && "bg-primaryBlue/5"
								)}
							>
								<span className="text-primaryBlue text-sm capitalize">
									{name}
								</span>
							</button>
						))}
					</div>
					<CreatableSelect
						options={type === "referrer" ? options : answersOptions}
						placeholder={"Select an option"}
						onChange={handleChange}
						value={selectedOption}
						formatCreateLabel={(inputValue) => `Search "${inputValue}"`}
					/>
				</div>
				<div className="col-span-12 flex md:flex-row flex-col gap-5">
					{overviews.map((item, index) => (
						<OverviewCard value={item} key={index} />
					))}
				</div>
				<div className="col-span-12 flex gap-5 xl:flex-row flex-col">
					<TotalRegisterChart data={chartSignUpData} />
					<TotalSalesChart data={chartPurchaseData} />
				</div>
			</div>
		</div>
	);
};

export default ReferrerAnalyticsView;
