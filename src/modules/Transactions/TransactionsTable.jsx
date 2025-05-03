"use client";
import React, { useState, useEffect } from "react";
import bitcoinIcon from "/public/img/common/bitcoin.svg";
import creditCardIcon from "/public/img/common/credit-card.svg";
import Image from "next/image";
import { ColumnText, TableDashboard, FilterBox, Button } from "@/components";
import ResolveOrdersModal from "../Orders/ResolveOrdersModal";
import SearchInput from "@/components/SearchInput/SearchInput";

import closeFilterIcon from "/public/img/common/close-filter.svg";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useParamSorting from "@/hooks/useParamSorting";
import Link from "next/link";
import exportArrayToCSV from "@/utils/exportToCSV";

const statusOptions = [
	{ value: "completed", label: "Completed" },
	{ value: "rejected", label: "Rejected" },
	{ value: "pending", label: "Pending" },
];

const methodOptions = [
	{
		value: "1",
		label: (
			<p className="flex items-center gap-2">
				{" "}
				<Image src={creditCardIcon} /> Stripe
			</p>
		),
	},
	{
		value: "2",
		label: (
			<p className="flex items-center gap-2">
				{" "}
				<Image src={bitcoinIcon} /> Crypto
			</p>
		),
	},
];

const paymentMethods = {
	1: "Stripe",
	2: "Cryptomus",
};
const formatNumber = (number) => {
	if (number === null || number === undefined) return "-";
	return Number(number).toLocaleString();
};

const TransactionsTable = ({ pagination, data, status }) => {
	const [selectedStatus, setSelectedStatus] = useState(null);
	const [selectedMethod, setSelectedMethod] = useState(null);
	const [filterString, setFilter] = useState("");
	const [loading, setLoading] = useState(false);

	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const exportOrdersToCSV = () => {
		setLoading(true);
		exportArrayToCSV(data, "transactions");
		setLoading(false);
	};

	const handleSearchChange = (e) => {
		setFilter(e.target.value);
	};

	const handleSearch = (e) => {
		if (e.key === "Enter") {
			const initialParams = searchParams.toString();
			const params = new URLSearchParams(initialParams);
			if (params.has("page")) params.delete("page");
			params.set("search", filterString);
			router.push(`?${params.toString()}`);
		}
	};

	const [sorting, setSorting] = useParamSorting({
		total_amount: "price",
		created: "date",
		id: "id",
	});

	const handleStatusSelect = (option) => {
		setSelectedStatus(option);
		const params = new URLSearchParams(searchParams);
		params.set("status", option.value);
		if (params.has("page")) params.delete("page");
		router.push(`?${params.toString()}`);
	};

	const handleMethodSelect = (option) => {
		setSelectedMethod(option);
		const params = new URLSearchParams(searchParams);
		params.set("method", option.value);
		if (params.has("page")) params.delete("page");
		router.push(`?${params.toString()}`);
	};

	const handleRemoveStatus = () => {
		setSelectedStatus(null);
		const params = new URLSearchParams(searchParams);
		params.delete("status");
		router.push(`?${params.toString()}`);
	};

	const handleRemoveMethod = () => {
		setSelectedMethod(null);
		const params = new URLSearchParams(searchParams);
		params.delete("method");
		router.push(`?${params.toString()}`);
	};

	useEffect(() => {
		setSelectedStatus(statusOptions.find((option) => option.value === status));
	}, [status]);

	useEffect(() => {
		const params = new URLSearchParams(searchParams);
		if (params.has("search")) setFilter(params.get("search"));
	}, [searchParams.toString()]);

	const columns = [
		{
			id: "id",
			header: "ID",
			accessorKey: "id",
			cell: (props) => <ColumnText value={props.getValue()} />,
		},
		{
			id: "email",
			header: "Email",
			accessorKey: "user_email",
			cell: (props) => (
				<Link href={`/users/${props.row.original.user_id}`}>
					<ColumnText value={props.getValue()} />
				</Link>
			),
			enableSorting: false,
		},
		{
			id: "price",
			header: "Amount",
			accessorKey: "total_amount",
			cell: (props) => (
				<ColumnText
					value={`$${formatNumber(parseFloat(props.getValue()).toFixed(2))}`}
				/>
			),
		},
		{
			id: "paymentMethod",
			header: "Payment Method",
			accessorKey: "payment_method",
			cell: (props) => (
				<div className="flex gap-2.5">
					<Image
						alt=""
						src={props.getValue() === "2" ? bitcoinIcon : creditCardIcon}
					/>
					<ColumnText
						value={`${paymentMethods[props.getValue()] ?? "Not Paid Yet"}`}
					/>
				</div>
			),
			enableSorting: false,
		},
		{
			id: "date",
			header: "Date",
			accessorKey: "created",
			cell: (props) => (
				<div className="flex gap-2.5">
					<ColumnText isDateFormat value={props.getValue()} />
				</div>
			),
		},
		{
			id: "status",
			header: "Status",
			accessorKey: "status",
			cell: (props) => <ColumnText isStatusText value={props.getValue()} />,
			enableSorting: false,
		},
		{
			id: "extra",
			header: "",
			accessorKey: "extra",
			cell: (props) =>
				props.row.original.label ? (
					<ResolveOrdersModal title={"Transaction"} />
				) : null,
			enableSorting: false,
		},
	];

	return (
		<div className="pt-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
			<div className="justify-between rounded-md flex items-center gap-4 flex-col md:flex-row">
				<div className="gap-2.5 flex items-center">
					<FilterBox
						title={"Status"}
						options={statusOptions}
						onSelect={handleStatusSelect}
						filterKey={"status"}
					/>
					<FilterBox
						title={"Method"}
						options={methodOptions}
						onSelect={handleMethodSelect}
						filterKey={"method"}
					/>
					{selectedStatus && (
						<div className="flex items-center gap-3 bg-primaryBlue/5 border border-primaryBlue p-3 rounded-md">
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
					{selectedMethod && (
						<div className="flex items-center gap-3 bg-primaryBlue/5 border border-primaryBlue p-3 rounded-md">
							<span className="text-primaryBlue text-sm">
								{selectedMethod.label}
							</span>
							<button>
								<Image
									src={closeFilterIcon}
									width={10}
									height={10}
									alt=""
									onClick={handleRemoveMethod}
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
			<TableDashboard
				sorting={sorting}
				setSorting={setSorting}
				data={data}
				options={pagination}
				columns={columns}
				isLoading={false}
				className={`border-b border-x`}
			/>
		</div>
	);
};

export default TransactionsTable;
