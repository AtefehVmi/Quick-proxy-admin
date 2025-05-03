"use client";
import React from "react";
import Link from "next/link";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import SearchInput from "@/components/SearchInput/SearchInput";

const ReferralsTable = ({ data }) => {
  const columns = [
    {
      id: "referrerEmail",
      header: "Referrer Email",
      accessorKey: "referrerEmail",
      cell: (props) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "userEmail",
      header: "User Email",
      accessorKey: "userEmail",
      cell: (props) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "orders",
      header: "Orders",
      accessorKey: "orders",
      cell: (props) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "price",
      header: "price ($)",
      accessorKey: "price",
      cell: (props) => <ColumnText value={`$${props.getValue()}`} />,
    },
    {
      id: "date",
      header: "Date",
      accessorKey: "date",
      cell: (props) => <ColumnText value={props.getValue()} />,
    },
  ];

  return (
    <div className="bg-white flex border flex-col rounded-10">
      <div className="flex pt-7 pb-9 px-5  flex-col md:flex-row items-center justify-between">
        <p className="text-18">Plans</p>
        <SearchInput placeholder={"search"} />
      </div>
      <TableDashboard
        data={data}
        columns={columns}
        isLoading={false}
        className=""
      />
    </div>
  );
};

export default ReferralsTable;
