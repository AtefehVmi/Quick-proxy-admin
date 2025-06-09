"use client";

import { QUERY_KEYS } from "@/constants/keys";
import CouponsContainer from "@/modules/Coupons/CouponsContainer";
import { getCoupons } from "@/services/Api";
import { supabase } from "@/services/supabaseClient";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import React from "react";

function CouponsPage() {
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const offset = (page - 1) * pageSize;
  const from = offset;
  const to = offset + pageSize - 1;

  const fetchPaginatedCoupons = async (from: number, to: number) => {
    const { data, error, count } = await supabase
      .from("coupons")
      .select("*", { count: "exact" })
      .range(from, to);

    if (error) throw new Error(error.message);
    return { data, count };
  };

  const { data: coupons, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.COUPONS, page, pageSize],
    queryFn: () => fetchPaginatedCoupons(from, to),
  });

  const pagination = {
    totalCount: coupons?.count ?? 0,
    pageSize,
    currentPage: page,
    count: coupons?.count ?? 0,
  };

  return (
    <div>
      <CouponsContainer
        isLoading={isLoading}
        coupons={coupons?.data ?? []}
        pagination={pagination}
      />
    </div>
  );
}

export default CouponsPage;
