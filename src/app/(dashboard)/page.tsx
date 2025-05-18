import DashboardPanel from "@/modules/Dashboard/DashboardPanel";

export const metadata = {
  title: "Dashboard | FastProxy.gg Admin",
};

export default async function Home() {
  return <DashboardPanel />;
}
