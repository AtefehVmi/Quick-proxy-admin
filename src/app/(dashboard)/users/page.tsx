import UsersTable from "@/modules/Users/UsersTable";
import { getUsers } from "@/services/SSRApi";

export const metadata = {
  title: "Users | Resi.gg Admin",
};

export interface SearchParams {
  page: number;
  pageSize: number;
  is_superuser?: string;
  ordering?: string;
  search?: string;
}

// Define the types for searchParams and response
interface UsersProps {
  searchParams: SearchParams;
}

async function Users({ searchParams }: UsersProps) {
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
