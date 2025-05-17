import ProductSalesChart from "@/modules/Dashboard/Chart/ProductSalesChart";
import TotalUsersChart from "@/modules/Dashboard/Chart/TotalUsersChart";
import { getProfitsBreakdown } from "@/services/SSRApi";
import TotalDepositsChart from "@/modules/Dashboard/Chart/TotalDepositsChart";
import Profits from "@/modules/Dashboard/Profits";
import OverviewPanel from "@/modules/Dashboard/OverviewPanel";
import FailedOrders from "@/modules/Dashboard/FailedOrders";
import TopPayingCustomers from "@/modules/Dashboard/TopPayingCustomers";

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

  // const residentialSales = Array.isArray(sales)
  //   ? sales.find((el) => el.product_name === "Residential Proxies")
  //   : null;

  return (
    <main className="w-full px-2.5 md:px-5 flex-col gap-3 2xl:gap-5 my-5">
      <div className="grid grid-cols-12 gap-3 2xl:gap-5">
        <div className="col-span-12 order-1 xl:order-none">
          <OverviewPanel />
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
        <div className="col-span-12 xl:col-span-6 order-3 xl:order-none overflow-auto">
          <FailedOrders />
        </div>
        <div className="col-span-12 xl:col-span-6 order-3 xl:order-none overflow-auto">
          <TopPayingCustomers />
        </div>
      </div>
    </main>
  );
}
