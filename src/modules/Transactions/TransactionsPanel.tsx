"use client";

import { useQuery } from "@tanstack/react-query";
import TransactionsTable from "./TransactionsTable";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrders } from "@/services/Api";
import { useSearchParams } from "next/navigation";

const allowedStatus: string[] = ["pending", "failed"];

const TransactionsPanel = () => {
  const searchParams = useSearchParams();

  const product = searchParams.get("product") ?? "";
  const rawStatus = searchParams.get("status") ?? "";
  const status = allowedStatus.includes(rawStatus) ? rawStatus : ""; // only use valid enums
  const ordering = searchParams.get("ordering") ?? "";
  const search = searchParams.get("search") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const queryParams = {
    limit: pageSize,
    offset: (page - 1) * pageSize,
    ...(product && { name: `eq.${product}` }),
    ...(status && { status: `eq.${status}` }),
    ...(ordering && { order: ordering }),
    ...(search && { search: `ilike.*${search}*` }),
    type: "eq.balance",
  };

  const { data: transactions, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.TRANSACTIONS, queryParams],
    queryFn: () => getOrders(queryParams),
  });

  const pagination = {
    count: transactions?.length,
  };

  return (
    <div className="bg-black h-full">
      <TransactionsTable
        isLoading={isLoading}
        status={rawStatus}
        pagination={pagination}
        data={transactions ?? []}
      />
    </div>
  );
};

export default TransactionsPanel;
