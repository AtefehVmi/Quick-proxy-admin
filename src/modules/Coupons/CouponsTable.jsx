"use client";
import React from "react";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import EditIcon from "public/img/common/edit.svg";
import DeleteIcon from "public/img/common/delete.svg";
import Link from "next/link";
import Image from "next/image";

function CouponsTable({ data, pagination }) {
  function formatDate(dateString) {
    const date = new Date(dateString);

    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const seconds = String(date.getUTCSeconds()).padStart(2, "0");

    const formattedDate = `${day}-${hours}-${year.toString().slice(-4)}`;
    return formattedDate;
  }

  const [sorting, setSorting] = useParamSorting({
    id: "id",
    quantity: "quantity",
    total_amount: "total_amount",
    updated: "updated",
  });

  const columns = [
    {
      id: "name",
      header: "Name",
      accessorKey: "name",
      cell: (props) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      cell: (props) => <ColumnText value={props.getValue()} />,
      enableSorting: false,
    },

    {
      id: "quantity",
      header: "Amount",
      accessorKey: "quantity",
      cell: (props) => <ColumnText value={`${props.getValue()}`} />,
    },
    {
      id: "total_amount",
      header: "Price($)",
      accessorKey: "total_amount",
      cell: (props) => <ColumnText value={`$${props.getValue()}`} />,
    },
    {
      id: "updated",
      header: "Create Date",
      accessorKey: "updated",
      cell: (props) => <ColumnText value={formatDate(props.getValue())} />,
    },
    {
      id: "updated",
      header: "Expiration Date",
      accessorKey: "updated",
      cell: (props) => <ColumnText value={formatDate(props.getValue())} />,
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
      id: "usage",
      header: "Usage Count",
      accessorKey: "total_usage",
      cell: (props) => <ColumnText value={formatDate(props.getValue())} />,
      enableSorting: false,
    },
    {
      id: "limitaions",
      header: "Limitation",
      accessorKey: "limitaions",
      cell: (props) => <BooleanCell isAdmin={props.getValue()} />,
      enableSorting: false,
    },
    {
      id: "actions",
      header: "",
      accessorKey: "id",
      cell: (props) => (
        <div className="flex items-center gap-3">
          <Link href={`users/${props.row.original.id}`}>
            <EditIcon />
          </Link>
          <Link href={`users/${props.row.original.id}`}>
            <Image alt="delete" src={DeleteIcon} />
          </Link>
        </div>
      ),
      enableSorting: false,
    },
  ];
  return (
    <TableDashboard
      data={data}
      columns={columns}
      isLoading={false}
      sorting={sorting}
      setSorting={setSorting}
      // tableHeight="400px"
      options={pagination}
      className={`border-b border-x border-borderGray`}
    />
  );
}

export default CouponsTable;
