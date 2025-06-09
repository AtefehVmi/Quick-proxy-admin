"use client";

import { QUERY_KEYS } from "@/constants/keys";
import FilterOrders from "@/modules/Orders/FilterOrders";
import { getOrders } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/services/supabaseClient";

function OrdersPage() {
  const searchParams = useSearchParams();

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
      .eq("type", "proxy");

    if (error) throw new Error(error.message);
    return { data, count };
  };

  const { data: ordersData, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, page, pageSize],
    queryFn: () => fetchPaginatedAccounts(from, to),
  });

  console.log(ordersData);

  const pagination = {
    totalCount: ordersData?.count ?? 0,
    pageSize,
    currentPage: page,
    count: ordersData?.count ?? 0,
  };

  return (
    <div className="bg-black h-full">
      <FilterOrders
        tableHeight={"max-h-[400px] min-h-[400px]"}
        isLoading={isLoading}
        pagination={pagination}
        orders={ordersData?.data ?? []}
        initialParams={{
          page: String(page),
          pageSize: String(pageSize),
        }}
      />
    </div>
  );
}

export default OrdersPage;
