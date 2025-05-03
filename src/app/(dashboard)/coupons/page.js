import { TableDashboard } from "@/components";
import CouponsContainer from "@/modules/Coupons/CouponsContainer";
import { getCoupons } from "@/services/SSRApi";
import { createColumnHelper } from "@tanstack/react-table";
import React from "react";

export const metadata = {
  title: "Coupons | Resi.gg Admin",
};

async function Coupons({ searchParams }) {
  const coupons = await getCoupons({
    params: {
      page: searchParams.page,
      page_size: searchParams.pageSize,
      ordering: searchParams?.ordering ?? "",
    },
  });

  const pagination = {
    count: coupons.count,
  };

  return (
    <div>
      <CouponsContainer coupons={coupons} pagination={pagination} />
    </div>
  );
}

export default Coupons;
