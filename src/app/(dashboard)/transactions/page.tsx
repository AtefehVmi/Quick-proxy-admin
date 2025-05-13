import TransactionsTable from "@/modules/Transactions/TransactionsTable";
import { getOrders } from "@/services/SSRApi";
import React from "react";

export const metadata = {
  title: "Deposits | FastProxy.gg Admin",
};

const choiceMap: Record<string, number> = {
  pending: 0,
  completed: 1,
  rejected: 2,
};

async function Transactions({ searchParams }: { searchParams: any }) {
  return (
    <div className="bg-black h-full">
      <TransactionsTable
        pagination={{ count: 0 }}
        data={[]}
        status={searchParams?.status}
      />
    </div>
  );
}

export default Transactions;
