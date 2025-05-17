import TransactionsPanel from "@/modules/Transactions/TransactionsPanel";

export const metadata = {
  title: "Deposits | FastProxy.gg Admin",
};

const choiceMap: Record<string, number> = {
  pending: 0,
  completed: 1,
  rejected: 2,
};

async function Transactions({ searchParams }: { searchParams: any }) {
  return <TransactionsPanel searchParams={searchParams} />;
}

export default Transactions;
