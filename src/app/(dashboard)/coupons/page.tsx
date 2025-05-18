"use client";

import { QUERY_KEYS } from "@/constants/keys";
import CouponsContainer from "@/modules/Coupons/CouponsContainer";
import { getCoupons } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import React from "react";

function Coupons() {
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
  };

  const { data: coupons, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.COUPONS, queryParams],
    queryFn: () => getCoupons(queryParams),
  });

  const pagination = {
    count: coupons?.length,
  };

  return (
    <div>
      <CouponsContainer
        isLoading={isLoading}
        coupons={coupons ?? []}
        pagination={pagination}
      />
    </div>
  );
}

export default Coupons;
