"use client";

import { getAccount, getOrders } from "@/services/Api";
import UserDetails from "./UserDetails";
import UserNote from "./UserNote";
import UserWallet from "./UserWallet";
import UsageChart from "./UsageChart";
import ResidentialInfo from "./ResidentialInfo";
import UserAnalytics from "./UserAnalytics";
import UserPlansTable from "./UserPlansTable";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { useSearchParams } from "next/navigation";

const choiceMap = {
  pending: 0,
  completed: 1,
  rejected: 2,
};

type ChoiceMapKey = keyof typeof choiceMap;

export default function UserDetailsPanel({ userId }: { userId: string }) {
  const searchParams = useSearchParams();

  const product = searchParams.get("product") ?? "";
  const status = searchParams.get("status") ?? "";
  const ordering = searchParams.get("ordering") ?? "";
  const search = searchParams.get("search") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const {
    data: user,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [...QUERY_KEYS.GET_USER, userId],
    queryFn: () => getAccount(userId!),
  });

  const queryParams = {
    user_id: `eq.${userId}`,
    select: "*",
    limit: pageSize,
    offset: (page - 1) * pageSize,
    ...(product && { name: `eq.${product}` }),
    ...(status && { status: `eq.${status}` }),
    ...(ordering && { order: ordering }),
    ...(search && { search: `ilike.*${search}*` }),
  };

  const { data: userOrders } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, queryParams],
    queryFn: () => getOrders(queryParams),
  });

  const pagination = {
    count: userOrders?.length,
  };

  if (isLoading) return "Loading...";
  if (isError || !user)
    return <p className="text-red-500">User not found or error:</p>;
  return (
    <div className="grid px-2.5 md:px-5 py-5 grid-cols-1 lg:grid-cols-20 gap-4">
      <div className="col-span-1 lg:col-span-14">
        <UserDetails user={user ?? 0} />
      </div>
      <div className="col-span-1 lg:col-span-6">
        <UserWallet user={user ?? 0} />
      </div>
      {/* <div className="col-span-1 lg:col-span-10">
        <UsageChart usage={undefined} />
      </div> */}
      <div className="col-span-1 lg:col-span-10">
        <ResidentialInfo user={user ?? 0} />
      </div>
      <div className="col-span-1 lg:col-span-10">
        <UserPlansTable
          userEmail={user?.email ?? 0}
          pagination={pagination}
          data={userOrders ?? []}
        />
      </div>
    </div>
  );
}
