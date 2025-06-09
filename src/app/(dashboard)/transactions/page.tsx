import TransactionsPanel from "@/modules/Transactions/TransactionsPanel";

export const metadata = {
  title: "Transactions | FastProxy.gg Admin",
};

const choiceMap: Record<string, number> = {
  pending: 0,
  completed: 1,
  rejected: 2,
};

async function Transactions() {
  return <TransactionsPanel />;
}

export default Transactions;
