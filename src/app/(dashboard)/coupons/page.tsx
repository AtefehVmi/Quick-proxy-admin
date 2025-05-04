import CouponsContainer from "@/modules/Coupons/CouponsContainer";
import { getCoupons } from "@/services/SSRApi";
import React from "react";

export const metadata = {
  title: "Coupons | FastProxy.gg Admin",
};

type SearchParams = {
  page: string;
  pageSize: string;
  ordering?: string;
};

type Coupon = {
  id: number;
  code: string;
  discount_type: string;
  discount: string;
  product: string;
  valid_to: string | null;
  valid_from: string;
  max_uses_per_user: number;
  max_global_uses: number;
};

type Pagination = {
  count: number;
};

async function Coupons({ searchParams }: { searchParams: SearchParams }) {
  const coupons = await getCoupons({
    params: {
      page: searchParams.page,
      page_size: searchParams.pageSize,
      ordering: searchParams?.ordering ?? "",
    },
  });

  const pagination: Pagination = {
    count: coupons.count,
  };

  return (
    <div>
      <CouponsContainer coupons={coupons ?? []} pagination={pagination} />
    </div>
  );
}

export default Coupons;
