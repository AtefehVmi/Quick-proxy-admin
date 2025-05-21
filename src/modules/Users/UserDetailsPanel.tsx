"use client";

import { getAccount } from "@/services/Api";
import UserDetails from "./UserDetails";
import UserWallet from "./UserWallet";
import ResidentialInfo from "./ResidentialInfo";
import UserPlansTable from "./UserPlansTable";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/services/supabaseClient";

export default function UserDetailsPanel({ userId }: { userId: string }) {
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const offset = (page - 1) * pageSize;
  const from = offset;
  const to = offset + pageSize - 1;

  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
  } = useQuery({
    queryKey: [...QUERY_KEYS.GET_USER, userId],
    queryFn: () => getAccount(userId),
  });

  const fetchPaginatedOrders = async (from: number, to: number) => {
    const { data, error, count } = await supabase
      .from("orders")
      .select("*", { count: "exact" })
      .eq("user_id", userId)
      .range(from, to);

    if (error) throw new Error(error.message);
    return { data, count };
  };

  const {
    data: userOrders,
    isLoading: isOrdersLoading,
    isError: isOrdersError,
  } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, userId, page, pageSize],
    queryFn: () => fetchPaginatedOrders(from, to),
  });

  const pagination = {
    totalCount: userOrders?.count ?? 0,
    pageSize,
    currentPage: page,
  };

  if (isUserLoading || isOrdersLoading) return "Loading...";

  if (isUserError || !user)
    return <p className="text-red-500">User not found or error.</p>;

  if (isOrdersError)
    return <p className="text-red-500">Failed to load user orders.</p>;

  return (
    <div className="grid px-2.5 md:px-5 py-5 grid-cols-1 lg:grid-cols-20 gap-4">
      <div className="col-span-1 lg:col-span-14">
        <UserDetails user={user} />
      </div>
      <div className="col-span-1 lg:col-span-6">
        <UserWallet user={user} />
      </div>
      <div className="col-span-1 lg:col-span-10">
        <ResidentialInfo user={user} />
      </div>
      <div className="col-span-1 lg:col-span-10">
        <UserPlansTable
          userEmail={user.email}
          pagination={pagination}
          data={userOrders?.data ?? []}
        />
      </div>
    </div>
  );
}
