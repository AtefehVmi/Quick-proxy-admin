"use client";
import React, { useEffect, useState } from "react";
import openTicketIcon from "/public/img/tickets/open-ticket.svg";
import closedTicketIcon from "/public/img/tickets/closed-ticket.svg";
import inProgressTicketIcon from "/public/img/tickets/inprogress-ticket.svg";
import resolvedTicketIcon from "/public/img/tickets/resolved-ticket.svg";
import OverviewCard from "../Dashboard/OverviewCard";
import TicketsTable from "./TicketsTable";
import { useRouter, useSearchParams } from "next/navigation";

function FilterTickets({ data, navigation, stats }) {
  const [selectedStatus, setSelectedStatus] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();

  const counts = stats.reduce((acc, { status, status_count }) => {
    acc[status] = status_count;
    return acc;
  }, {});

  const statusData = [
    {
      status: "OPEN",
      title: "Open Tickets",
      icon: openTicketIcon,
      amount: counts?.["OPEN"] ?? 0,
    },
    {
      status: "IN_PROGRESS",
      title: "In Progress Tickets",
      icon: inProgressTicketIcon,
      amount: counts?.["IN PROGRESS"] ?? 0,
    },
    {
      status: "CLOSED",
      title: "Closed Tickets",
      icon: closedTicketIcon,
      amount: counts?.["CLOSED"] ?? 0,
    },
    {
      status: "RESOLVED",
      title: "Resolved Tickets",
      icon: resolvedTicketIcon,
      amount: counts?.["RESOLVED"] ?? 0,
    },
  ];

  const handleSelectStatus = (status) => {
    const initialParams = searchParams.toString();
    const params = new URLSearchParams(initialParams);
    if (status === selectedStatus) {
      setSelectedStatus("");
      params.delete("status");
      router.push(`?${params.toString()}`);
      return;
    }

    setSelectedStatus(status);
    params.set("status", status);
    router.push(`?${params.toString()}`);
  };

  useEffect(() => {
    const status = searchParams.get("status");

    if (status) {
      setSelectedStatus(status);
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex md:flex-row flex-col gap-5">
        {statusData.map((item, index) => (
          <OverviewCard
            key={index}
            value={item}
            isSelected={item.status === selectedStatus}
            onClick={() => handleSelectStatus(item.status)}
          />
        ))}
      </div>
      <TicketsTable tickets={data} navigation={navigation} />
    </div>
  );
}

export default FilterTickets;
