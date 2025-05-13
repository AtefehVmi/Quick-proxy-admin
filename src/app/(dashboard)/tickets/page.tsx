import TicketsTable from "@/modules/Tickets/TicketsTable";
import React from "react";
import FilterTickets from "@/modules/Tickets/FilterTickets";
import { getTickets, getTicketStats } from "@/services/SSRApi";

export const metadata = {
  title: "Tickets | FastProxy.gg Admin",
};

async function Tickets({ searchParams }: any) {
  return (
    <div className="flex w-full px-2.5 md:px-5 flex-col gap-5 my-5">
      <FilterTickets navigation={{ count: 0 }} data={[]} stats={[]} />
    </div>
  );
}

export default Tickets;
