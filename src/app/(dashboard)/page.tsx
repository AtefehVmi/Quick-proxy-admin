import ProductSalesChart from "@/modules/Dashboard/Chart/ProductSalesChart";
import TotalUsersChart from "@/modules/Dashboard/Chart/TotalUsersChart";
import TotalDepositsChart from "@/modules/Dashboard/Chart/TotalDepositsChart";
import OverviewPanel from "@/modules/Dashboard/OverviewPanel";

// export const metadata = {
//   title: "Dashboard | FastProxy.gg Admin",
// };

type HomeProps = {
  searchParams?: any;
};

export default async function Home({ searchParams }: HomeProps) {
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
}
