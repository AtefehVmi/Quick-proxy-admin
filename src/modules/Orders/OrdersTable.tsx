"use client";
import React from "react";
import Link from "next/link";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import ResolveOrdersModal from "./ResolveOrdersModal";
import useParamSorting from "@/hooks/useParamSorting";
import { ColumnDef } from "@tanstack/react-table";

type Order = {
  id: string;
  user_id: string;
  product_id: number;
  plan_id: number | null;
  quantity: number;
  price: number;
  final_price: number;
  coupon_id: string | null;
  status: string;
  status_reason: string | null;
  updated_at: string;
  provider: string;
  type: string;
  created_at: string;
  location_id: number | null;
  label: string;
  extra: any;
};

type Pagination = {
  count: number;
};

type OrdersTableProps = {
  data: any[];
  pagination: Pagination;
  title?: string;
  isLoading?: boolean;
  tableHeight?: string;
};

const formatNumber = (number: number | null | undefined) => {
  if (number === null || number === undefined) return "-";
  return Number(number).toLocaleString();
};

const OrdersTable: React.FC<OrdersTableProps> = ({
  data,
  pagination,
  title,
  isLoading,
  tableHeight,
}) => {
  const [sorting, setSorting] = useParamSorting({
    id: "id",
    quantity: "quantity",
    price: "price",
    updated_at: "updated_at",
  });

  const columns: ColumnDef<Order>[] = [
    {
      id: "id",
      header: "ID",
      accessorKey: "id",
      cell: (props) => <ColumnText value={props.getValue<number>()} />,
    },
    {
      id: "user_id",
      header: "User ID",
      accessorKey: "user_id",
      cell: (props) => (
        <Link href={`/users/${props.row.original.user_id}`}>
          <ColumnText value={props.getValue<string>()} />
        </Link>
      ),
      enableSorting: false,
    },
    {
      id: "product_id",
      header: "Product ID",
      accessorKey: "product_id",
      cell: (props) => (
        <ColumnText value={props.getValue<string>()} className={"capitalize"} />
      ),
      enableSorting: false,
    },
    {
      id: "plan_id",
      header: "Plan ID",
      accessorKey: "plan_id",
      cell: (props) => <ColumnText value={`${props.getValue() ?? "-"}`} />,
      enableSorting: false,
    },
    {
      id: "quantity",
      header: "Quantity",
      accessorKey: "quantity",
      cell: (props) => <ColumnText value={`${props.getValue<number>()}`} />,
    },
    {
      id: "price",
      header: "Price($)",
      accessorKey: "price",
      cell: (props) => (
        <ColumnText
          value={`$${formatNumber(
            parseFloat(props.getValue<number>().toFixed(2))
          )}`}
        />
      ),
    },
    {
      id: "final_price",
      header: "Final Price($)",
      accessorKey: "final_price",
      cell: (props) => (
        <ColumnText
          value={`$${formatNumber(
            parseFloat(props.getValue<number>().toFixed(2))
          )}`}
        />
      ),
    },
    {
      id: "coupon_id",
      header: "Coupon ID",
      accessorKey: "coupon_id",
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
      id: "location_id",
      header: "Location ID",
      accessorKey: "location_id",
      cell: (props) => <ColumnText value={props.getValue<number>()} />,
    },
    {
      id: "provider",
      header: "Provider",
      accessorKey: "provider",
      cell: (props) => <ColumnText value={props.getValue<number>()} />,
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      cell: (props) => <ColumnText value={props.getValue<number>()} />,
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
      id: "status_reason",
      header: "Status Reason",
      accessorKey: "status_reason",
      cell: (props) => (
        <ColumnText isStatusText={true} value={props.getValue<string>()} />
      ),
      enableSorting: false,
    },
    {
      id: "updated_at",
      header: "Updated At",
      accessorKey: "updated_at",
      cell: (props) => (
        <ColumnText isDateFormat value={props.getValue<string>()} />
      ),
    },
    {
      id: "created_at",
      header: "Created At",
      accessorKey: "created_at",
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
      tableHeight={tableHeight}
      title={title ?? ""}
      data={data}
      columns={columns}
      isLoading={isLoading}
      sorting={sorting}
      setSorting={setSorting}
      options={pagination}
    />
  );
};

export default OrdersTable;
