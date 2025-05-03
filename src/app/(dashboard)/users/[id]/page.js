import React from "react";
import UserDetails from "@/modules/Users/UserDetails";
import UserWallet from "@/modules/Users/UserWallet";
import UserStatus from "@/modules/Users/UserStatus";
import UserData from "@/modules/Users/UserData";
import UserPlansTable from "@/modules/Users/UserPlansTable";
import { getOrders, getUser, getUserUsage } from "@/services/SSRApi";
import { redirect } from "next/navigation";
import UserNote from "@/modules/Users/UserNote";
import UsageChart from "@/modules/Users/UsageChart";
import ResidentialInfo from "@/modules/Users/ResidentialInfo";
import UserAnalytics from "@/modules/Users/UserAnalytics";

export const metadata = {
	title: "User Details | Resi.gg Admin",
};
const choiceMap = {
	pending: 0,
	completed: 1,
	rejected: 2,
};

const User = async ({ params, searchParams }) => {
	const { id } = params;
	const user = await getUser(id);
	const [usage, userOrders] = await Promise.all([
		getUserUsage(user.id, { params: { span: searchParams.span } }),
		getOrders({
			params: {
				user: id,
				all: true,
				page: searchParams.page,
				page_size: searchParams.pageSize,
				ordering: searchParams?.ordering ?? "",
				name: searchParams?.product ?? "",
				status: choiceMap[searchParams?.status] ?? "",
				search: searchParams?.search ?? "",
			},
		}),
	]);

	if (user.error && user.status === 404) {
		redirect("/users");
	}
	<div className="lg:col-span-6 col-span-12 gap-5 flex flex-col">
		<UserData user={user} />
	</div>;

	return (
		<div className="grid px-2.5 md:px-5 py-5 grid-cols-1 lg:grid-cols-20 gap-4">
			<div className="col-span-1 lg:col-span-11">
				<UserDetails user={user} />
			</div>
			<div className="col-span-1 lg:col-span-5">
				<UserNote user={user} />
			</div>
			<div className="col-span-1 lg:col-span-4">
				<UserWallet user={user} />
			</div>
			<div className="col-span-1 lg:col-span-8">
				<UsageChart usage={usage} />
			</div>
			<div className="col-span-1 lg:col-span-8">
				<ResidentialInfo user={user} />
			</div>
			<div className="col-span-1 lg:col-span-4 row-span-2">
				<UserAnalytics user={user} />
			</div>
			<div className="col-span-1 lg:col-span-16">
				<UserPlansTable
					userEmail={user?.email}
					pagination={{ count: userOrders.count }}
					data={userOrders.results ?? []}
				/>
			</div>
		</div>
	);
};

export default User;
