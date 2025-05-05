"use client";

import { QUERY_KEYS } from "@/constants/keys";
import CouponsContainer from "@/modules/Coupons/CouponsContainer";
import { getCoupons } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import React from "react";

export const mockCoupons = {
  results: [
    {
      id: 1,
      code: "WELCOME10",
      discount_type: "percent",
      discount: 10,
      valid_from: "2025-05-01T00:00:00Z",
      valid_to: "2025-06-01T00:00:00Z",
      max_uses_per_user: 5,
      total_usage: 20,
    },
    {
      id: 2,
      code: "SUMMER50",
      discount_type: "fixed",
      discount: 50,
      valid_from: "2025-05-10T00:00:00Z",
      valid_to: "2025-07-01T00:00:00Z",
      max_uses_per_user: 1,
      total_usage: 3,
    },
    {
      id: 3,
      code: "FREESHIP",
      discount_type: "percent",
      discount: 100,
      valid_from: "2025-05-05T00:00:00Z",
      valid_to: "2025-12-31T00:00:00Z",
      max_uses_per_user: 10,
      total_usage: 50,
    },
  ],
  pagination: {
    count: 3,
    next: null,
    previous: null,
  },
};

function Coupons() {
  const { data: coupons } = useQuery({
    queryKey: QUERY_KEYS.COUPONS,
    queryFn: () => getCoupons(),
  });

  return (
    <div>
      <CouponsContainer
        coupons={mockCoupons}
        pagination={mockCoupons.pagination}
      />
    </div>
  );
}

export default Coupons;
