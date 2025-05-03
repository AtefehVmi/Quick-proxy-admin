import UsersTable from "@/modules/Users/UsersTable";
import { getUsers } from "@/services/SSRApi";

export const metadata = {
  title: "Users | Resi.gg Admin",
};

async function Users({ searchParams }) {
	const res = await getUsers({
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
		<div className="bg-white">
			<UsersTable data={res?.results || []} pagination={pagination} />
		</div>
	);
}

export default Users;
