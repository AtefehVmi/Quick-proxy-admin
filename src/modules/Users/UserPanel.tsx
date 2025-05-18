"use client";

import { QUERY_KEYS } from "@/constants/keys";
import UsersTable from "@/modules/Users/UsersTable";
import { getAccounts } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";

const UserPanel = () => {
  const pagination = {
    count: 0,
  };

  const { data: users } = useQuery({
    queryKey: QUERY_KEYS.GET_USERS,
    queryFn: () => getAccounts(),
  });
  console.log(users);

  return (
    <div className="bg-black">
      <UsersTable data={users ?? []} pagination={pagination} />
    </div>
  );
};
export default UserPanel;
