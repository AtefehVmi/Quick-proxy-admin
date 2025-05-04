import FilterOrders from "@/modules/Orders/FilterOrders";
import { getOrders } from "@/services/SSRApi";
import React from "react";

export const metadata = {
  title: "Orders | FastProxy.gg Admin",
};

const choiceMap = {
  pending: 0,
  completed: 1,
  rejected: 2,
};

type ChoiceMapKey = keyof typeof choiceMap;

interface OrdersPageProps {
  searchParams: {
    page?: string;
    pageSize?: string;
    product?: string;
    status?: ChoiceMapKey;
    ordering?: string;
    search?: string;
  };
}

async function Orders({ searchParams }: OrdersPageProps) {
  const data = await getOrders({
    params: {
      page: searchParams.page,
      page_size: searchParams.pageSize,
      name: searchParams.product ?? "",
      status: searchParams.status ? choiceMap[searchParams.status] : "",
      ordering: searchParams.ordering ?? "",
      search: searchParams.search ?? "",
      topups: false,
    },
  });

  const pagination = {
    count: data.count,
  };

  return (
    <div className="bg-black h-full">
      <FilterOrders
        pagination={pagination}
        orders={data?.results ?? []}
        initialParams={searchParams}
      />
    </div>
  );
}

export default Orders;
