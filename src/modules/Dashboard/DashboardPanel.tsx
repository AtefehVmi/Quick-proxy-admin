"use client";

import ProductSalesChart from "@/modules/Dashboard/Chart/ProductSalesChart";
import TotalUsersChart from "@/modules/Dashboard/Chart/TotalUsersChart";
import TotalDepositsChart from "@/modules/Dashboard/Chart/TotalDepositsChart";
import OverviewPanel from "@/modules/Dashboard/OverviewPanel";
import { useEffect, useState } from "react";
import { supabase } from "@/services/supabaseClient";
import { useRouter } from "next/navigation";

const DashboardPanel = () => {
  // const [loading, setLoading] = useState(true);
  // const router = useRouter();

  // useEffect(() => {
  //   const checkOnboardingStatus = async () => {
  //     const {
  //       data: { user },
  //       error,
  //     } = await supabase.auth.getUser();

  //     if (error || !user) {
  //       router.push("/sign-in");
  //       return;
  //     }
  //   };

  //   checkOnboardingStatus();
  // }, [supabase, router]);

  // if (loading) {
  //   return (
  //     <div className="flex justify-center items-center min-h-screen">
  //       Loading...
  //     </div>
  //   );
  // }

  return (
    <main className="w-full px-2.5 md:px-5 flex-col gap-3 2xl:gap-5 my-5">
      <div className="grid grid-cols-12 gap-3 2xl:gap-5">
        <div className="col-span-12 order-1 xl:order-none">
          <OverviewPanel />
        </div>
        <div className="col-span-12 xl:col-span-6 order-1 xl:order-none">
          <div className="w-full col-span-8 h-full">
            <ProductSalesChart />
          </div>
        </div>
        <div className="col-span-12 xl:col-span-6 order-3 xl:order-none overflow-auto">
          <TotalDepositsChart />
        </div>
        <div className="col-span-12 xl:col-span-6 order-3 xl:order-none overflow-auto">
          <TotalUsersChart />
        </div>
      </div>
    </main>
  );
};

export default DashboardPanel;
