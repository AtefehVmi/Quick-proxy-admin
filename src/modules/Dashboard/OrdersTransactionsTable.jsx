"use client";
import React from "react";
import Link from "next/link";
import { ColumnText, TableDashboard } from "@/components";

function OrdersTransactionsTable({ data }) {
	const columns = [
		{
			id: "id",
			header: "ID",
			accessorKey: "id",
			cell: (props) => <ColumnText value={props.getValue()} />,
		},
		{
			id: "type",
			header: "Product",
			accessorKey: "product_name",
			cell: (props) => (
				<ColumnText value={props.getValue()} className={"capitalize"} />
			),
		},

		{
			id: "total",
			header: "Amount",
			accessorKey: "total_amount",
			cell: (props) => (
				<ColumnText value={`$${+parseFloat(props.getValue()).toFixed(2)}`} />
			),
		},
	];
	return (
		<div className="flex border border-borderGray bg-white rounded-10 flex-col">
			<p className="pt-5 px-5 pb-6 font-poppins text-blackText font-medium text-18">
				Recent orders
			</p>
			<TableDashboard
				tableHeight={"600px"}
				data={data}
				columns={columns}
				noPagination
				isLoading={false}
				className={""}
			/>
		</div>
	);
}

export default OrdersTransactionsTable;
