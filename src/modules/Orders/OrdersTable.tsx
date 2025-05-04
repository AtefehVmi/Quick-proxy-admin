"use client";
import React from "react";
import Link from "next/link";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import ResolveOrdersModal from "./ResolveOrdersModal";
import useParamSorting from "@/hooks/useParamSorting";
import { ColumnDef } from "@tanstack/react-table";

type Order = {
  id: number;
  user_id: number;
  user_email: string;
  product_name: string;
  plan_name: string | null;
  quantity: number;
  total_amount: number;
  coupon_code: string | null;
  status: string;
  updated: string;
  extra?: any;
  label?: string;
};

type Pagination = {
  count: number;
};

type OrdersTableProps = {
  data: any[];
  pagination: Pagination;
};

const formatNumber = (number: number | null | undefined) => {
  if (number === null || number === undefined) return "-";
  return Number(number).toLocaleString();
};

const OrdersTable: React.FC<OrdersTableProps> = ({ data, pagination }) => {
  const [sorting, setSorting] = useParamSorting({
    id: "id",
    quantity: "quantity",
    total_amount: "total_amount",
    updated: "updated",
  });

  const columns: ColumnDef<Order>[] = [
    {
      id: "id",
      header: "ID",
      accessorKey: "id",
      cell: (props) => <ColumnText value={props.getValue<number>()} />,
    },
    {
      id: "user_email",
      header: "Email",
      accessorKey: "user_email",
      cell: (props) => (
        <Link href={`/users/${props.row.original.user_id}`}>
          <ColumnText value={props.getValue<string>()} />
        </Link>
      ),
      enableSorting: false,
    },
    {
      id: "product_name",
      header: "Product",
      accessorKey: "product_name",
      cell: (props) => (
        <ColumnText value={props.getValue<string>()} className={"capitalize"} />
      ),
      enableSorting: false,
    },
    {
      id: "plan_name",
      header: "Plan",
      accessorKey: "plan_name",
      cell: (props) => <ColumnText value={`${props.getValue() ?? "-"}`} />,
      enableSorting: false,
    },
    {
      id: "quantity",
      header: "Amount",
      accessorKey: "quantity",
      cell: (props) => <ColumnText value={`${props.getValue<number>()}`} />,
    },
    {
      id: "total_amount",
      header: "Price($)",
      accessorKey: "total_amount",
      cell: (props) => (
        <ColumnText
          value={`$${formatNumber(
            parseFloat(props.getValue<number>().toFixed(2))
          )}`}
        />
      ),
    },
    {
      id: "coupon",
      header: "Coupon",
      accessorKey: "coupon_code",
      cell: (props) => {
        const couponValue = props.getValue<string | null>();
        return couponValue ? (
          <ColumnText value={couponValue} />
        ) : (
          <BooleanCell isAdmin={false} />
        );
      },
      enableSorting: false,
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (props) => (
        <ColumnText isStatusText={true} value={props.getValue<string>()} />
      ),
      enableSorting: false,
    },
    {
      id: "updated",
      header: "Date",
      accessorKey: "updated",
      cell: (props) => (
        <ColumnText isDateFormat value={props.getValue<string>()} />
      ),
    },
    {
      id: "extra",
      header: "",
      accessorKey: "extra",
      cell: (props) =>
        props.row.original.label ? (
          <ResolveOrdersModal title={"Order"} />
        ) : null,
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
      options={pagination}
    />
  );
};

export default OrdersTable;
