"use client";
import React, { FC, SVGProps, useEffect, useState } from "react";
import OpenTicketIcon from "public/img/tickets/open-ticket.svg";
import ClosedTicketIcon from "public/img/tickets/closed-ticket.svg";
import InProgressTicketIcon from "public/img/tickets/inprogress-ticket.svg";
import ResolvedTicketIcon from "public/img/tickets/resolved-ticket.svg";
import OverviewCard from "../Dashboard/OverviewCard";
import TicketsTable from "./TicketsTable";
import { useRouter, useSearchParams } from "next/navigation";

interface FilterTicketsProps {
  data: any[];
  navigation: { count: number };
  stats: any[];
}

interface StatusDataItem {
  status: string;
  title: string;
  icon: FC<SVGProps<SVGElement>>;
  amount: number;
}

function FilterTickets({ data, navigation, stats }: FilterTicketsProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  const router = useRouter();
  const searchParams = useSearchParams();

  const counts: Record<string, number> = Array.isArray(stats)
    ? stats.reduce((acc: Record<string, number>, { status, status_count }) => {
        acc[status] = status_count;
        return acc;
      }, {})
    : {};

  const statusData: StatusDataItem[] = [
    {
      status: "OPEN",
      title: "Open Tickets",
      icon: OpenTicketIcon,
      amount: counts["OPEN"] ?? 0,
    },
    {
      status: "IN_PROGRESS",
      title: "In Progress Tickets",
      icon: InProgressTicketIcon,
      amount: counts["IN PROGRESS"] ?? 0,
    },
    {
      status: "CLOSED",
      title: "Closed Tickets",
      icon: ClosedTicketIcon,
      amount: counts["CLOSED"] ?? 0,
    },
    {
      status: "RESOLVED",
      title: "Resolved Tickets",
      icon: ResolvedTicketIcon,
      amount: counts["RESOLVED"] ?? 0,
    },
  ];

  const handleSelectStatus = (status: string) => {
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
