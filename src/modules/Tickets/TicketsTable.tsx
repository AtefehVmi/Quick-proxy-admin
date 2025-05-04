"use client";
import React from "react";
import Link from "next/link";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import SearchInput from "@/components/SearchInput/SearchInput";
import useParamSorting from "@/hooks/useParamSorting";
import { ColumnDef } from "@tanstack/react-table";

interface TicketsTableProps {
  tickets: any[];
  navigation: { count: number };
}

function TicketsTable({ tickets, navigation }: TicketsTableProps) {
  const [sorting, setSorting] = useParamSorting({
    id: "id",
    created_at: "created_at",
    updated_at: "updated_at",
    order: "order",
  });

  const columns: ColumnDef<any>[] = [
    {
      id: "title",
      header: "Subject",
      accessorKey: "title",
      cell: (props) => (
        <Link href={`/tickets/${props.row.original.id}`}>
          <ColumnText value={props.getValue() as string} />
        </Link>
      ),
      enableSorting: false,
    },
    {
      id: "id",
      header: "ID",
      accessorKey: "id",
      cell: (props) => <ColumnText value={String(props.getValue())} />,
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (props) => (
        <ColumnText isStatusText={true} value={props.getValue() as string} />
      ),
      enableSorting: false,
    },
    {
      id: "order",
      header: "Order",
      accessorKey: "order",
      cell: (props) => <ColumnText value={String(props.getValue())} />,
    },
    {
      id: "created_at",
      header: "Created Date",
      accessorKey: "created_at",
      cell: (props) => (
        <ColumnText isDateFormat value={props.getValue() as string} />
      ),
    },
    {
      id: "updated_at",
      header: "Last Update",
      accessorKey: "updated_at",
      cell: (props) => (
        <ColumnText isDateFormat value={props.getValue() as string} />
      ),
    },
    {
      id: "view",
      header: "",
      accessorKey: "view",
      cell: (props) => (
        <Link
          href={`/tickets/${props.row.original.id}`}
          className="text-primaryBlue border-b border-primaryBlue text-sm"
        >
          View
        </Link>
      ),
      enableSorting: false,
    },
  ];

  return (
    <div>
      <div className="pt-6 flex w-full flex-col gap-5 bg-black-2">
        <div className="flex justify-between items-center px-5">
          <p className="text-18">Tickets</p>
          <SearchInput bg="bg-black-border" placeholder={"Search"} />
        </div>
        <TableDashboard
          sorting={sorting}
          setSorting={setSorting}
          options={navigation}
          data={tickets}
          columns={columns}
          isLoading={false}
        />
      </div>
    </div>
  );
}

export default TicketsTable;
