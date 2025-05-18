"use client";

import TotalIncomIcon from "public/images/wallet-income.png";
import TotalSalesIcon from "public/images/money-income.png";
import TotalUsersIcon from "public/images/users.png";
import ResidentialSoldIcon from "public/images/wallet.png";
import OverviewCard from "./OverviewCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getDeposits, getSignUps, getSold } from "@/services/Api";

const OverviewPanel = () => {
  const { data: signups } = useQuery({
    queryKey: QUERY_KEYS.SIGN_UPS,
    queryFn: () => getSignUps(),
  });
  const totalRegisters = signups?.reduce(
    (sum: any, item: any) => sum + item.total_change,
    0
  );

  const { data: sold } = useQuery({
    queryKey: QUERY_KEYS.SOLD,
    queryFn: () => getSold(),
  });

  const allTimeSales = sold?.reduce(
    (sum: any, item: any) => sum + item.total_change,
    0
  );

  const { data: deposits } = useQuery({
    queryKey: QUERY_KEYS.DEPOSITS,
    queryFn: () => getDeposits(),
  });

  const todaysIncome = deposits?.reduce(
    (sum: any, item: any) => sum + item.total_change,
    0
  );

  const overviews = [
    {
      title: "Total Registers",
      icon: TotalUsersIcon,
      amount: `${totalRegisters ?? 0}`,
    },
    {
      title: "Today's income",
      icon: TotalIncomIcon,
      amount: `$${todaysIncome ?? 0}`,
    },
    {
      title: "All Time Sales",
      icon: TotalSalesIcon,
      amount: `$${allTimeSales ?? 0}`,
    },
    {
      title: "Residential Sold",
      icon: ResidentialSoldIcon,
      amount: `${0} GB`,
    },
  ];

  return (
    <div className="w-full flex flex-col lg:flex-row gap-5">
      {overviews.map((item, index) => (
        <OverviewCard value={item} key={index} />
      ))}
    </div>
  );
};
export default OverviewPanel;
