"use client";
import React, { useState, useEffect } from "react";
import OrdersTable from "./OrdersTable";
import { Button, FilterBox } from "@/components";
import Image from "next/image";
import closeFilterIcon from "/public/img/common/close-filter.svg";
import SearchInput from "@/components/SearchInput/SearchInput";
import { useRouter, useSearchParams } from "next/navigation";
import exportArrayToCSV from "@/utils/exportToCSV";

const filterOptions = [
	{ value: 1, label: "Residential (legacy)" },
	{ value: 2, label: "Static Residential" },
	{ value: 3, label: "Static Datacenter" },
	{ value: 4, label: "Sneaker" },
	{ value: 5, label: "Mobile/LTE" },
	{ value: 6, label: "Rotating Mobile" },
	{ value: 7, label: "Rotating Datacenter" },
	{ value: 8, label: "Residential" },
];

const statusOptions = [
	{ value: "pending", label: "Pending" },
	{ value: "completed", label: "Completed" },
	{ value: "rejected", label: "Rejected" },
];

const FilterOrders = ({ orders, pagination, initialParams }) => {
	const [selectedFilter, setSelectedFilter] = useState(null);
	const [selectedStatus, setSelectedStatus] = useState(null);
	const [filterString, setFilter] = useState(initialParams?.search ?? "");
	const [loading, setLoading] = useState(false);

	const router = useRouter();
	const searchParams = useSearchParams();

	const exportOrdersToCSV = () => {
		setLoading(true);
		exportArrayToCSV(orders, "orders");
		setLoading(false);
	};

	useEffect(() => {
		const params = new URLSearchParams(searchParams);
		setSelectedStatus(params.get("status") ?? null);
		setSelectedFilter(params.get("product") ?? null);
		setFilter(params.get("search") ?? "");
	}, []);

	const handleSearchChange = (e) => {
		setFilter(e.target.value);
	};

	const handleSearch = (e) => {
		if (e.key === "Enter") {
			const initialParams = searchParams.toString();
			const params = new URLSearchParams(initialParams);
			params.set("search", filterString);
			// reset page param
			if (params.has("page")) params.delete("page");
			router.push(`?${params.toString()}`);
		}
	};

	const handleFilterSelect = (option) => {
		setSelectedFilter(option);
	};

	const handleRemoveFilter = () => {
		setSelectedFilter(null);

		// reset only this param and page param
		const params = new URLSearchParams(searchParams);
		if (params.has("product")) params.delete("product");
		if (params.has("page")) params.delete("page");

		router.push(`/orders?${params.toString()}`);
	};

	const handleStatusSelect = (option) => {
		setSelectedStatus(option);
	};

	const handleRemoveStatus = () => {
		setSelectedStatus(null);

		// reset only this param and page param
		const params = new URLSearchParams(searchParams);
		if (params.has("status")) params.delete("status");
		if (params.has("page")) params.delete("page");

		router.push(`/orders?${params.toString()}`);
	};

	useEffect(() => {
		if (initialParams?.product) {
			setSelectedFilter(
				filterOptions.find(
					(options) => options.value === +initialParams.product
				)
			);
		}
		if (initialParams?.status) {
			setSelectedStatus(
				statusOptions.find((options) => options.value === initialParams.status)
			);
		}
	}, [initialParams]);

	return (
		<div className="pt-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
			<div className="flex md:flex-row flex-col gap-4 justify-between rounded-md m-6 items-center">
				<div className="gap-2.5 flex items-center">
					<FilterBox
						onSelect={handleFilterSelect}
						options={filterOptions}
						title={"Filter"}
						filterKey={"product"}
					/>
					{selectedFilter && (
						<div className="flex items-center gap-3 justify-between bg-primaryBlue/5 border border-primaryBlue p-3 rounded-md">
							<span className="text-primaryBlue text-sm">
								{selectedFilter.label}
							</span>
							<button>
								<Image
									src={closeFilterIcon}
									width={10}
									height={10}
									alt=""
									onClick={handleRemoveFilter}
								/>
							</button>
						</div>
					)}
					<FilterBox
						onSelect={handleStatusSelect}
						options={statusOptions}
						title={"Status"}
						filterKey={"status"}
					/>
					{selectedStatus && (
						<div className="flex justify-between items-center gap-3 bg-primaryBlue/5 border border-primaryBlue p-3 rounded-md">
							<span className="text-primaryBlue text-sm">
								{selectedStatus.label}
							</span>
							<button>
								<Image
									src={closeFilterIcon}
									width={10}
									height={10}
									alt=""
									onClick={handleRemoveStatus}
								/>
							</button>
						</div>
					)}
				</div>
				<div className="flex gap-4">
					<SearchInput
						placeholder={"Search"}
						value={filterString}
						onChange={handleSearchChange}
						onKeyDown={handleSearch}
					/>
					<Button
						className={"!py-2 px-4"}
						variant={"secondary"}
						onClick={exportOrdersToCSV}
						loading={loading}
					>
						Export as CSV
					</Button>
				</div>
			</div>
			<OrdersTable data={orders} pagination={pagination} />
		</div>
	);
};

export default FilterOrders;
