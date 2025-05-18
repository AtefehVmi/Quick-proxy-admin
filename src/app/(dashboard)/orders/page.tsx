"use client";

import { QUERY_KEYS } from "@/constants/keys";
import FilterOrders from "@/modules/Orders/FilterOrders";
import { getOrders } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useSearchParams } from "next/navigation";

function Orders() {
  const searchParams = useSearchParams();

  const product = searchParams.get("product") ?? "";
  const status = searchParams.get("status") ?? "";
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
    type: "eq.proxy",
  };

  const { data: ordersData, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, queryParams],
    queryFn: () => getOrders(queryParams),
  });

  console.log(ordersData);

  const pagination = {
    count: ordersData?.length,
  };

  return (
    <div className="bg-black h-full">
      <FilterOrders
        isLoading={isLoading}
        pagination={pagination}
        orders={ordersData ?? []}
        initialParams={{
          page: String(page),
          pageSize: String(pageSize),
          product,
          status: status as "pending" | "completed" | "failed",
          ordering,
          search,
        }}
      />
    </div>
  );
}

export default Orders;
