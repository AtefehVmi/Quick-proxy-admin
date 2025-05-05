import UsersTable from "@/modules/Users/UsersTable";
import { getUsers } from "@/services/SSRApi";

export const metadata = {
  title: "Users | FastProxy.gg Admin",
};

async function Users({ searchParams }: any) {
  const res: any = await getUsers({
    params: {
      page: searchParams.page,
      page_size: searchParams.pageSize,
      is_superuser: searchParams?.is_superuser ?? "",
      ordering: searchParams?.ordering ?? "",
      search: searchParams?.search ?? "",
    },
  });

  const pagination = {
    count: res.count,
  };

  return (
    <div className="bg-black">
      <UsersTable data={res?.results || []} pagination={pagination} />
    </div>
  );
}

export default Users;
