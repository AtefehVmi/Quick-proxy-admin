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

const choiceMap = {
  pending: 0,
  completed: 1,
  rejected: 2,
};

type ChoiceMapKey = keyof typeof choiceMap;

export default function UserDetailsPanel({
  searchParams,
  userId,
}: {
  userId: string;
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const {
    data: { user },
    isLoading,
    isError,
  } = useQuery({
    queryKey: [...QUERY_KEYS.GET_USER, userId],
    queryFn: () => getAccount(userId!),
  });

  const queryParams = {
    params: {
      user: userId,
      all: true,
      page: searchParams?.page as string,
      page_size: searchParams?.pageSize as string,
      ordering: (searchParams?.ordering as string) ?? "",
      name: (searchParams?.product as string) ?? "",
      status: searchParams?.status
        ? choiceMap[searchParams.status as ChoiceMapKey]
        : "",
      search: (searchParams?.search as string) ?? "",
    },
  };

  const { data: userOrders } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, queryParams],
    queryFn: () => getOrders(queryParams),
  });

  //   if (user?.error && user?.status === 404) {
  //     redirect("/users");
  //   }

  // const [usage, userOrders] = await Promise.all([
  //   getUserUsage(user.id, { params: { span: searchParams?.span as string } }),
  //   getOrders({
  //     params: {
  //       user: userId,
  //       all: true,
  //       page: searchParams?.page as string,
  //       page_size: searchParams?.pageSize as string,
  //       ordering: (searchParams?.ordering as string) ?? "",
  //       name: (searchParams?.product as string) ?? "",
  //       status: searchParams?.status
  //         ? choiceMap[searchParams.status as ChoiceMapKey]
  //         : "",
  //       search: (searchParams?.search as string) ?? "",
  //     },
  //   }),
  // ]);
  if (isLoading) return "Loading...";
  if (isError || !user)
    return <p className="text-red-500">User not found or error:</p>;
  return (
    <div className="grid px-2.5 md:px-5 py-5 grid-cols-1 lg:grid-cols-20 gap-4">
      <div className="col-span-1 lg:col-span-11">
        <UserDetails user={user ?? 0} />
      </div>
      <div className="col-span-1 lg:col-span-5">
        <UserNote user={user ?? 0} />
      </div>
      <div className="col-span-1 lg:col-span-4">
        <UserWallet user={user ?? 0} />
      </div>
      <div className="col-span-1 lg:col-span-8">
        <UsageChart usage={undefined} />
      </div>
      <div className="col-span-1 lg:col-span-8">
        <ResidentialInfo user={user ?? 0} />
      </div>
      <div className="col-span-1 lg:col-span-4 row-span-2">
        <UserAnalytics user={user ?? 0} />
      </div>
      <div className="col-span-1 lg:col-span-16">
        <UserPlansTable
          userEmail={user?.email ?? 0}
          // pagination={{ count: userOrders?.count }}
          data={user ?? []}
          pagination={0}
        />
      </div>
    </div>
  );
}
