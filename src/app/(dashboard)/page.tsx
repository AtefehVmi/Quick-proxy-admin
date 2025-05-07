import TotalIncomIcon from "public/images/wallet-income.png";
import TotalSalesIcon from "public/images/money-income.png";
import TotalUsersIcon from "public/images/users.png";
import ResidentialSoldIcon from "public/images/wallet.png";
import OverviewCard from "@/modules/Dashboard/OverviewCard";
import ProductSalesChart from "@/modules/Dashboard/Chart/ProductSalesChart";
import TotalUsersChart from "@/modules/Dashboard/Chart/TotalUsersChart";
import {
  getAnalytics,
  getProfitsBreakdown,
  getResidentialSales,
} from "@/services/SSRApi";
import TotalDepositsChart from "@/modules/Dashboard/Chart/TotalDepositsChart";
import Profits from "@/modules/Dashboard/Profits";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getAccount } from "@/services/Api";
import { supabase } from "@/services/supabaseClient";

// export const metadata = {
//   title: "Dashboard | FastProxy.gg Admin",
// };

type HomeProps = {
  searchParams?: any;
};

export default async function Home({ searchParams }: HomeProps) {
  const profits = await getProfitsBreakdown({
    params: { span: searchParams?.span },
  });
  const stats = await getAnalytics();
  const sales = await getResidentialSales({
    params: { span: searchParams?.span },
  });

  const residentialSales = Array.isArray(sales)
    ? sales.find((el) => el.product_name === "Residential Proxies")
    : null;

  // const { data, isLoading } = useQuery({
  //   queryKey: QUERY_KEYS.GET_USER,
  //   queryFn: async () => {
  //     const {
  //       data: { user },
  //       error,
  //     } = await supabase.auth.getUser();

  //     if (error || !user) throw error || new Error("No user found");

  //     return getAccount(user.id);
  //   },
  // });
  // console.log(data);

  const overviews = [
    {
      title: "Total Registers",
      icon: TotalUsersIcon,
      amount: stats?.total_users?.toLocaleString() ?? 0,
    },
    {
      title: "Today's income",
      icon: TotalIncomIcon,
      amount: `$${stats?.todays_income?.toLocaleString() ?? 0}`,
    },
    {
      title: "All Time Sales",
      icon: TotalSalesIcon,
      amount: `$${stats?.total_sales?.toLocaleString() ?? 0}`,
    },
    {
      title: "Residential Sold",
      icon: ResidentialSoldIcon,
      amount: `${residentialSales?.total_quantity ?? 0} GB`,
    },
  ];

  return (
    <main className="w-full px-2.5 md:px-5 flex-col gap-3 2xl:gap-5 my-5">
      <div className="grid grid-cols-12 gap-3 2xl:gap-5">
        <div className="col-span-12 order-1 xl:order-none">
          <div className="w-full flex flex-col lg:flex-row gap-5">
            {overviews.map((item, index) => (
              <OverviewCard value={item} key={index} />
            ))}
          </div>
        </div>
        <div className="col-span-12 xl:col-span-6 order-1 xl:order-none">
          <div className="w-full col-span-8 h-full">
            <TotalDepositsChart />
          </div>
        </div>
        <div className="col-span-12 xl:col-span-6 order-3 xl:order-none overflow-auto">
          <Profits profits={profits} />
        </div>
        <div className="col-span-12 xl:col-span-6 order-3 xl:order-none overflow-auto">
          <ProductSalesChart />
        </div>
        <div className="col-span-12 xl:col-span-6 order-3 xl:order-none overflow-auto">
          <TotalUsersChart />
        </div>
      </div>
    </main>
  );
}
