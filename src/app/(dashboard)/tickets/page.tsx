import TicketsTable from "@/modules/Tickets/TicketsTable";
import React from "react";
import FilterTickets from "@/modules/Tickets/FilterTickets";
import { getTickets, getTicketStats } from "@/services/SSRApi";

export const metadata = {
  title: "Tickets | FastProxy.gg Admin",
};

async function Tickets({ searchParams }: any) {
  const response = await getTickets({
    params: {
      ordering: searchParams?.ordering ?? "",
      status: searchParams?.status ?? "",
    },
  });

  const stats = await getTicketStats();

  return (
    <div className="flex w-full px-2.5 md:px-5 flex-col gap-5 my-5">
      <FilterTickets
        navigation={{ count: response.count }}
        data={response.results || []}
        stats={stats ?? []}
      />
    </div>
  );
}

export default Tickets;
