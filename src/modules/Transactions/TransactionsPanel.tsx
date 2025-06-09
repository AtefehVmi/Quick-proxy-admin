"use client";

import { useQuery } from "@tanstack/react-query";
import TransactionsTable from "./TransactionsTable";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrders } from "@/services/Api";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/services/supabaseClient";

const allowedStatus: string[] = [
  "pending",
  "processing",
  "processed",
  "wrong_amount",
  "wrong_amount_waiting",
  "failed",
  "system_error",
  "canceled",
  "refund_pending",
  "refund_failed",
  "refunded",
];

const TransactionsPanel = () => {
  const searchParams = useSearchParams();

  const rawStatus = searchParams.get("status") ?? "";
  const status = allowedStatus.includes(rawStatus) ? rawStatus : "";
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const offset = (page - 1) * pageSize;
  const from = offset;
  const to = offset + pageSize - 1;

  const fetchPaginatedAccounts = async (from: number, to: number) => {
    const { data, error, count } = await supabase
      .from("orders")
      .select("*", { count: "exact" })
      .range(from, to)
      .eq("type", "balance");

    if (error) throw new Error(error.message);
    return { data, count };
  };

  const { data: transactions, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.TRANSACTIONS, page, pageSize, rawStatus],
    queryFn: () => fetchPaginatedAccounts(from, to),
  });

  const pagination = {
    totalCount: transactions?.count ?? 0,
    pageSize,
    currentPage: page,
    count: transactions?.count ?? 0,
  };

  return (
    <div className="bg-black h-full">
      <TransactionsTable
        isLoading={isLoading}
        status={rawStatus}
        pagination={pagination}
        data={transactions?.data ?? []}
      />
    </div>
  );
};

export default TransactionsPanel;
