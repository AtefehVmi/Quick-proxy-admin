"use client";

import { QUERY_KEYS } from "@/constants/keys";
import OrdersTable from "../Orders/OrdersTable";
import { getOrders } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

const FailedOrders = () => {
  const searchParams = useSearchParams();

  const product = searchParams.get("product") ?? "";
  const ordering = searchParams.get("ordering") ?? "";
  const search = searchParams.get("search") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const queryParams = {
    limit: pageSize,
    offset: (page - 1) * pageSize,
    ...(product && { name: `eq.${product}` }),
    status: `eq.failed`,
    ...(ordering && { order: ordering }),
    ...(search && { search: `ilike.*${search}*` }),
  };

  const { data: ordersData, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, queryParams],
    queryFn: () => getOrders(queryParams),
  });

  const pagination = {
    count: ordersData?.length,
  };
  return (
    <OrdersTable
      isLoading={isLoading}
      title="Failed Orders"
      data={ordersData ?? []}
      pagination={pagination}
    />
  );
};
export default FailedOrders;
