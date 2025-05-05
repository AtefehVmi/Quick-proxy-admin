"use client";

import { QUERY_KEYS } from "@/constants/keys";
import CouponsContainer from "@/modules/Coupons/CouponsContainer";
import { getCoupons } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import React from "react";

function Coupons() {
  const { data: coupons } = useQuery({
    queryKey: QUERY_KEYS.COUPONS,
    queryFn: () => getCoupons(),
  });

  return (
    <div>
      <CouponsContainer
        coupons={{ results: coupons ?? [] }}
        pagination={{ count: coupons?.length ?? 0 }}
      />
    </div>
  );
}

export default Coupons;
