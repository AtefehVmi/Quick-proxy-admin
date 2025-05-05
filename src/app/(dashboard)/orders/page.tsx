"use client";

import { QUERY_KEYS } from "@/constants/keys";
import FilterOrders from "@/modules/Orders/FilterOrders";
import { getOrders } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useSearchParams } from "next/navigation";

function Orders() {
  const searchParams = useSearchParams();

  const page = searchParams.get("page") ?? "1";
  const pageSize = searchParams.get("pageSize") ?? "10";
  const product = searchParams.get("product") ?? "";
  const status = searchParams.get("status") ?? "";
  const ordering = searchParams.get("ordering") ?? "";
  const search = searchParams.get("search") ?? "";

  const { data: orders } = useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: () => getOrders(),
  });

  console.log(orders);

  return (
    <div className="bg-black h-full">
      <FilterOrders
        pagination={{ count: orders?.length ?? 0 }}
        orders={orders ?? []}
        initialParams={{
          page,
          pageSize,
          product,
          status: status as "pending" | "completed" | "rejected",
          ordering,
          search,
        }}
      />
    </div>
  );
}

export default Orders;
