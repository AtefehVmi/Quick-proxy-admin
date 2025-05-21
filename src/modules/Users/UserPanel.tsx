"use client";

import { QUERY_KEYS } from "@/constants/keys";
import UsersTable from "@/modules/Users/UsersTable";
import { getAccounts } from "@/services/Api";
import { supabase } from "@/services/supabaseClient";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

const allowedStatus: string[] = ["pending", "failed"];

const UserPanel = () => {
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  const offset = (page - 1) * pageSize;
  const from = offset;
  const to = offset + pageSize - 1;

  const fetchPaginatedAccounts = async (from: number, to: number) => {
    const { data, error, count } = await supabase
      .from("accounts")
      .select("*", { count: "exact" })
      .range(from, to);

    if (error) throw new Error(error.message);
    return { data, count };
  };

  const { data: users, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.GET_USERS, page, pageSize],
    queryFn: () => fetchPaginatedAccounts(from, to),
  });

  const pagination = {
    totalCount: users?.count ?? 0,
    pageSize,
    currentPage: page,
  };

  return (
    <div className="bg-black">
      <UsersTable
        isLoading={isLoading}
        data={users?.data ?? []}
        pagination={pagination}
      />
    </div>
  );
};
export default UserPanel;
