"use client";
import Link from "next/link";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import { useEffect, useState } from "react";
import { FilterBox } from "@/components";
import Image from "next/image";
import closeFilterIcon from "/public/img/common/close-filter.svg";
import { useRouter, useSearchParams } from "next/navigation";
import bitcoinIcon from "/public/img/common/bitcoin.svg";
import creditCardIcon from "/public/img/common/credit-card.svg";

const paymentMethods = {
	1: "Stripe",
	2: "Cryptomus",
};

const productOptions = [
	{ value: 1, label: "Residential (legacy)" },
	{ value: 2, label: "Static Residential" },
	{ value: 3, label: "Static Datacenter" },
	{ value: 4, label: "Sneaker" },
	{ value: 5, label: "Mobile/LTE" },
	{ value: 6, label: "Rotating Mobile" },
	{ value: 7, label: "Rotating Datacenter" },
	{ value: 8, label: "Residential" },
];

function UserPlansTable({ pagination, data, userEmail }) {
	const [selectedFilter, setSelectedFilter] = useState(null);
	const router = useRouter();
	const searchParams = useSearchParams();

	const hasPlan = (name) => {
		if (
			["Static Residential", "Static Datacenter", "Sneaker Proxies"].includes(
				name
			)
		) {
			return true;
		}
	};

	const handleFilterSelect = (option) => {
		setSelectedFilter(option);
		const params = new URLSearchParams(searchParams);
		params.set("product", option.value);
		if (params.has("page")) params.delete("page"); // Reset page number when filter changes
		router.push(`?${params.toString()}`);
	};

	const handleRemoveFilter = () => {
		setSelectedFilter(null);
		const params = new URLSearchParams(searchParams);
		if (params.has("product")) params.delete("product");
		if (params.has("page")) params.delete("page"); // Reset page number when filter changes
		router.push(`?${params.toString()}`);
	};

	const getIcon = (method) => {
		return <Image alt="" src={method === "2" ? bitcoinIcon : creditCardIcon} />;
	};

	useEffect(() => {
		const initialProduct = searchParams.get("product");
		if (initialProduct) {
			setSelectedFilter(
				productOptions.find((option) => option.value === +initialProduct)
			);
		}
	}, [searchParams]);

	const columns = [
		{
			id: "id",
			header: "ID",
			accessorKey: "id",
			cell: (props) => (
				<Link href={`/orders?search=${userEmail}`}>
					<ColumnText value={props.getValue()} />
				</Link>
			),
		},
		{
			id: "product_name",
			header: "Product",
			accessorKey: "product_name",
			cell: (props) => (
				<ColumnText
					value={
						props.getValue() === "balance" ? (
							<p className="flex gap-2">
								Top Up {getIcon(props.row.original.payment_method)}
							</p>
						) : (
							<p className="flex gap-2">
								{props.getValue()}
								{hasPlan(props.getValue()) &&
									` (${props.row.original.plan_name})`}
							</p>
						)
					}
				/>
			),
		},
		{
			id: "ref_id",
			header: "Ref ID",
			accessorKey: "reference_id",
			cell: (props) => <ColumnText value={props.getValue()} />,
		},
		{
			id: "quantity",
			header: "Amount",
			accessorKey: "quantity",
			cell: (props) => <ColumnText value={`${props.getValue()}`} />,
		},

		{
			id: "total_amount",
			header: "Price($)",
			accessorKey: "total_amount",
			cell: (props) => (
				<ColumnText value={`$${+parseFloat(props.getValue()).toFixed(2)}`} />
			),
		},
		{
			id: "coupon",
			header: "Coupon",
			accessorKey: "coupon_code",
			cell: (props) =>
				props.getValue() ?? <BooleanCell isAdmin={props.getValue()} />,
			enableSorting: false,
		},
		// {
		// 	id: "payment",
		// 	header: "Payment",
		// 	accessorKey: "payment",
		// 	cell: (props) => (
		// 		<ColumnText isStatusText={true} value={props.getValue()} />
		// 	),
		// },
		{
			id: "status",
			header: "Status",
			accessorKey: "status",
			cell: (props) => (
				<ColumnText isStatusText={true} value={props.getValue()} />
			),
		},
		{
			id: "created",
			header: "Created",
			accessorKey: "created",
			cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
		},
		{
			id: "updated",
			header: "Updated",
			accessorKey: "updated",
			cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
		},
	];
	return (
		<div className="pt-6 flex w-full flex-col gap-5 border border-borderGray bg-white rounded-10">
			<div className="flex md:flex-row flex-col gap-4 justify-between rounded-md m-6 items-center">
				<FilterBox
					onSelect={handleFilterSelect}
					options={productOptions}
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
			</div>
			<p className="p-5 text-18">Transactions</p>{" "}
			{data?.length ? (
				<TableDashboard
					data={data}
					columns={columns}
					isLoading={false}
					options={pagination}
					className={`border-b border-x`}
				/>
			) : (
				<p className="p-5 text-[14px]">No orders!</p>
			)}
		</div>
	);
}

export default UserPlansTable;
