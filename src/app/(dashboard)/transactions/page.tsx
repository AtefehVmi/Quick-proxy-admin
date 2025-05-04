import TransactionsTable from "@/modules/Transactions/TransactionsTable";
import { getOrders } from "@/services/SSRApi";
import React from "react";

// Define all types in this file
export const metadata = {
  title: "Deposits | Resi.gg Admin",
};

// Define the mapping for status choices
const choiceMap: Record<string, number> = {
  pending: 0,
  completed: 1,
  rejected: 2,
};

// Define the types for searchParams and the order structure
interface SearchParams {
  page?: string;
  pageSize?: string;
  status?: string;
  method?: string;
  ordering?: string;
  search?: string;
}

async function Transactions({ searchParams }: { searchParams: SearchParams }) {
  const ordersResponse: any = await getOrders({
    params: {
      page: searchParams.page,
      page_size: searchParams.pageSize,
      product__name: "balance",
      status: choiceMap[searchParams?.status ?? ""] ?? "",
      transaction__payment_method: searchParams?.method,
      ordering: searchParams?.ordering ?? "",
      search: searchParams?.search ?? "",
      all: "true",
    },
  });

  return (
    <div className="bg-black h-full">
      <TransactionsTable
        pagination={{ count: ordersResponse.count }}
        data={ordersResponse.results ?? []}
        status={searchParams?.status}
      />
    </div>
  );
}

export default Transactions;
