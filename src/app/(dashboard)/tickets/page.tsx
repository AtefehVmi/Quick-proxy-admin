import TicketsTable from "@/modules/Tickets/TicketsTable";
import React from "react";
import FilterTickets from "@/modules/Tickets/FilterTickets";
import { getTickets, getTicketStats } from "@/services/SSRApi";

interface TicketsPageProps {
  searchParams?: {
    ordering?: string;
    status?: string;
  };
}

interface TicketsResponse {
  count: number;
  results: any[];
}

interface TicketStat {
  status: string;
  status_count: number;
}

export const metadata = {
  title: "Tickets | FastProxy.gg Admin",
};

async function Tickets({ searchParams }: TicketsPageProps) {
  const response: TicketsResponse = await getTickets({
    params: {
      ordering: searchParams?.ordering ?? "",
      status: searchParams?.status ?? "",
    },
  });

  const stats: TicketStat[] = await getTicketStats();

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
