"use client";

import { useQuery } from "@tanstack/react-query";
import TransactionsTable from "./TransactionsTable";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrders } from "@/services/Api";
import { useSearchParams } from "next/navigation";

const TransactionsPanel = ({ searchParams }: { searchParams: any }) => {
  const { data: transactions } = useQuery({
    queryKey: [...QUERY_KEYS.TRANSACTIONS, "type=balance"],
    queryFn: () => getOrders({ type: "eq.balance" }),
  });

  const pagination = {
    count: transactions?.length,
  };

  return (
    <div className="bg-black h-full">
      <TransactionsTable
        pagination={pagination}
        data={transactions ?? []}
        status={searchParams?.status}
      />
    </div>
  );
};
export default TransactionsPanel;
