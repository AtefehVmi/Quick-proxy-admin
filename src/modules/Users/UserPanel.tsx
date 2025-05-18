"use client";

import { QUERY_KEYS } from "@/constants/keys";
import UsersTable from "@/modules/Users/UsersTable";
import { getAccounts } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

const allowedStatus: string[] = ["pending", "failed"];

const UserPanel = () => {
  const searchParams = useSearchParams();

  const product = searchParams.get("product") ?? "";
  const rawStatus = searchParams.get("status") ?? "";
  const status = allowedStatus.includes(rawStatus) ? rawStatus : ""; // only use valid enums
  const ordering = searchParams.get("ordering") ?? "";
  const search = searchParams.get("search") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const queryParams = {
    limit: pageSize,
    offset: (page - 1) * pageSize,
    ...(product && { name: `eq.${product}` }),
    ...(status && { status: `eq.${status}` }),
    ...(ordering && { order: ordering }),
    ...(search && { search: `ilike.*${search}*` }),
  };

  const { data: users, isLoading } = useQuery({
    queryKey: QUERY_KEYS.GET_USERS,
    queryFn: () => getAccounts(queryParams),
  });

  const pagination = {
    count: users?.length,
  };

  return (
    <div className="bg-black">
      <UsersTable
        isLoading={isLoading}
        data={users ?? []}
        pagination={pagination}
      />
    </div>
  );
};
export default UserPanel;
