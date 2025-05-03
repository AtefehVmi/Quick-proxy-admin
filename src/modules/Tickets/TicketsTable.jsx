"use client";
import React from "react";
import Link from "next/link";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import SearchInput from "@/components/SearchInput/SearchInput";
import useParamSorting from "@/hooks/useParamSorting";

function TicketsTable({ tickets, navigation }) {
  const [sorting, setSorting] = useParamSorting({
    id: "id",
    created_at: "created_at",
    updated_at: "updated_at",
    order: "order",
  });

  const columns = [
    {
      id: "title",
      header: "Subject",
      accessorKey: "title",
      cell: (props) => (
        <Link href={`/tickets/${props.row.original.id}`}>
          <ColumnText value={props.getValue()} />
        </Link>
      ),
      enableSorting: false,
    },
    {
      id: "id",
      header: "ID",
      accessorKey: "id",
      cell: (props) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (props) => (
        <ColumnText isStatusText={true} value={props.getValue()} />
      ),
      enableSorting: false,
    },
    {
      id: "order",
      header: "Order",
      accessorKey: "order",
      cell: (props) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "created_at",
      header: "Created Date",
      accessorKey: "created_at",
      cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
    },
    {
      id: "updated_at",
      header: "Last Update",
      accessorKey: "updated_at",
      cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
    },
    {
      id: "view",
      header: "",
      accessorKey: "view",
      cell: (props) => (
        <Link
          href={`tickets/${props.row.original.id}`}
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
      <div className="pt-6 flex w-full flex-col gap-5 bg-white rounded-10 border">
        <div className="flex justify-between items-center px-5">
          <p className="text-18">Tickets</p>
          <SearchInput placeholder={"Search"} />
        </div>
        <TableDashboard
          sorting={sorting}
          setSorting={setSorting}
          options={navigation}
          data={tickets}
          columns={columns}
          isLoading={false}
          className={`border-b border-x`}
        />
      </div>
    </div>
  );
}

export default TicketsTable;
