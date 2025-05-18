"use client";

import TotalIncomIcon from "public/images/wallet-income.png";
import TotalSalesIcon from "public/images/money-income.png";
import TotalUsersIcon from "public/images/users.png";
import UserIcon from "public/images/user.png";
import OverviewCard from "./OverviewCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import {
  getDeposits,
  getSignUps,
  getSold,
  getTotalUsers,
} from "@/services/Api";

const OverviewPanel = () => {
  const { data: totalUsers } = useQuery({
    queryKey: QUERY_KEYS.TOTAL_USERS,
    queryFn: () => getTotalUsers(),
  });

  console.log(totalUsers);
  const totalUsersCount =
    totalUsers?.find(
      (item: { metric_name: string; value: number }) =>
        item.metric_name === "total_users"
    )?.value ?? 0;

  const totalRegisters =
    totalUsers?.find(
      (item: { metric_name: string; value: number }) =>
        item.metric_name === "total_signups_today"
    )?.value ?? 0;

  const allTimeSales =
    totalUsers?.find(
      (item: { metric_name: string; value: number }) =>
        item.metric_name === "total_sold_today"
    )?.value ?? 0;

  const todaysIncome =
    totalUsers?.find(
      (item: { metric_name: string; value: number }) =>
        item.metric_name === "total_deposits_today"
    )?.value ?? 0;

  const overviews = [
    {
      title: "Total Signups Today",
      icon: TotalUsersIcon,
      amount: `${totalRegisters ?? 0}`,
    },
    {
      title: "Total Deposits Today",
      icon: TotalIncomIcon,
      amount: `$${todaysIncome ?? 0}`,
    },
    {
      title: "Total Sold Today",
      icon: TotalSalesIcon,
      amount: `$${allTimeSales ?? 0}`,
    },
    {
      title: "Total Users",
      icon: UserIcon,
      amount: `${totalUsersCount ?? 0}`,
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
