import TransactionsTable from "@/modules/Transactions/TransactionsTable";
import { getOrders } from "@/services/SSRApi";
import React from "react";

export const metadata = {
	title: "Deposits | Resi.gg Admin",
};

const choiceMap = {
	pending: 0,
	completed: 1,
	rejected: 2,
};

async function Transactions({ searchParams }) {
	const orders = await getOrders({
		params: {
			page: searchParams.page,
			page_size: searchParams.pageSize,
			product__name: "balance",
			status: choiceMap[searchParams?.status] ?? "",
			transaction__payment_method: searchParams?.method,
			ordering: searchParams?.ordering ?? "",
			search: searchParams?.search ?? "",
			all: "true",
		},
	});

	return (
		<div className="bg-white h-full">
			<TransactionsTable
				pagination={{ count: orders.count }}
				data={orders.results}
				status={searchParams?.status}
			/>
		</div>
	);
}

export default Transactions;
