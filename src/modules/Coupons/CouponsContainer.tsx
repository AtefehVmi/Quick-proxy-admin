"use client";

import React, { useMemo, useState } from "react";
import SearchInput from "@/components/SearchInput/SearchInput";
import { ColumnText, TableDashboard } from "@/components";
import NewCouponModal from "./NewCouponModal";
import { createColumnHelper } from "@tanstack/react-table";
import EditIcon from "public/img/common/edit.svg";
import useParamSorting from "@/hooks/useParamSorting";
import CouponModal from "./CouponModal";
import Button from "@/components/Button";

type Pagination = {
  count: number;
  next?: string | null;
  previous?: string | null;
};

type CouponsContainerProps = {
  coupons: any[];
  pagination: Pagination;
  isLoading?: boolean;
};

const columnHelper = createColumnHelper<any>();

function CouponsContainer({
  coupons,
  pagination,
  isLoading,
}: CouponsContainerProps) {
  const [selectedCoupon, setSelectedCoupon] = useState<any | undefined>(
    undefined
  );
  const [sorting, setSorting] = useParamSorting({
    id: "id",
    code: "code",
    discount_type: "discount_type",
    discount: "discount",
    starts_at: "from",
    expires_at: "to",
    quantity: "quantity",
    usage: "usage",
    active: "active",
    created_at: "created_at",
    updated_at: "updated_at",
  });

  const handleEdit = (row: any) => {
    setSelectedCoupon(row);
  };

  const handleCloseEdit = () => {
    setSelectedCoupon(undefined);
  };

  const couponsColumnDef = useMemo(
    () => [
      columnHelper.accessor("id", {
        id: "id",
        header: "ID",
        cell: (props) => <ColumnText value={props.getValue()} />,
      }),
      columnHelper.accessor("code", {
        id: "code",
        header: "Code",
        cell: (props) => <ColumnText value={props.getValue()} />,
      }),
      columnHelper.accessor("discount_type", {
        id: "discount_type",
        header: "Discount type",
        cell: (props) => <ColumnText value={props.getValue()} />,
      }),
      columnHelper.accessor("discount", {
        id: "discount",
        header: "Discount",
        cell: (props) => {
          const value = props.getValue();
          const text =
            props.row.original?.discount_type === "percent"
              ? `${value}%`
              : `$${value}`;
          return <ColumnText value={text} />;
        },
      }),
      columnHelper.accessor("starts_at", {
        id: "from",
        header: "Valid from",
        cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
      }),
      columnHelper.accessor("expires_at", {
        id: "to",
        header: "Valid to",
        cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
      }),
      columnHelper.accessor("qunatity", {
        id: "quantity",
        header: "Quantity",
        cell: (props) => <ColumnText value={props.getValue()} />,
      }),
      columnHelper.accessor("usage", {
        id: "usage",
        header: "Usage",
        cell: (props) => {
          const content =
            parseInt(String(props.getValue())) !== -1
              ? String(props.getValue())
              : "No usage";
          return <ColumnText value={content} />;
        },
      }),
      columnHelper.accessor("active", {
        id: "active",
        header: "Active",
        cell: (props) => <ColumnText value={props.getValue()} />,
      }),
      columnHelper.accessor("created_at", {
        id: "created_at",
        header: "Created At",
        cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
      }),
      columnHelper.accessor("updated_at", {
        id: "updated_at",
        header: "Updated At",
        cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
      }),
      columnHelper.accessor("action", {
        id: "action",
        header: "",
        cell: (props) => {
          return (
            <Button
              className={"!py-0"}
              variant="text"
              onClick={() => handleEdit(props.row.original)}
            >
              <EditIcon />
            </Button>
          );
        },
      }),
    ],
    []
  );

  return (
    <div className="bg-black h-[calc(100vh-73px)] py-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
      <div className="flex md:flex-row flex-col gap-4 justify-between rounded-md my-6 items-center">
        <SearchInput placeholder="Search" />
        <NewCouponModal />
      </div>
      <CouponModal
        isOpen={!!selectedCoupon}
        handleClose={handleCloseEdit}
        initialData={selectedCoupon}
      />
      <TableDashboard
        tableHeight="max-h-[400px] min-h-[400px]"
        isLoading={isLoading}
        data={coupons ?? []}
        columns={couponsColumnDef}
        sorting={sorting}
        setSorting={setSorting}
        options={pagination}
      />
    </div>
  );
}

export default CouponsContainer;
