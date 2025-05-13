import UsersTable from "@/modules/Users/UsersTable";
import { getUsers } from "@/services/SSRApi";

export const metadata = {
  title: "Users | FastProxy.gg Admin",
};

async function Users({ searchParams }: any) {
  const pagination = {
    count: 0,
  };

  return (
    <div className="bg-black">
      <UsersTable data={[]} pagination={pagination} />
    </div>
  );
}

export default Users;
