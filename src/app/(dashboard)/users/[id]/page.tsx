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

interface UserProps {
  params: any;
  searchParams: any;
}

const User: React.FC<UserProps> = async ({ params, searchParams }) => {
  // Temporary safe defaults
  const user: any = null;
  const usage: any = null;
  const userOrders: any = { count: 0, results: [] };

  return (
    <div className="grid px-2.5 md:px-5 py-5 grid-cols-1 lg:grid-cols-20 gap-4">
      <div className="col-span-1 lg:col-span-11">
        <UserDetails user={user ?? {}} />
      </div>
      <div className="col-span-1 lg:col-span-5">
        <UserNote user={user ?? {}} />
      </div>
      <div className="col-span-1 lg:col-span-4">
        <UserWallet user={user ?? {}} />
      </div>
      <div className="col-span-1 lg:col-span-8">
        <UsageChart usage={usage ?? {}} />
      </div>
      <div className="col-span-1 lg:col-span-8">
        <ResidentialInfo user={user ?? {}} />
      </div>
      <div className="col-span-1 lg:col-span-4 row-span-2">
        <UserAnalytics user={user ?? {}} />
      </div>
      <div className="col-span-1 lg:col-span-16">
        <UserPlansTable
          userEmail={user?.email ?? ""}
          pagination={{ count: userOrders?.count ?? 0 }}
          data={userOrders?.results ?? []}
        />
      </div>
    </div>
  );
};

export default User;
