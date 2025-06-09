"use client";
import React, { useState, useEffect, useMemo } from "react";
import BitcoinIcon from "public/img/common/bitcoin.svg";
import CreditCardIcon from "public/img/common/credit-card.svg";
import {
  ColumnText,
  TableDashboard,
  FilterBox,
  BooleanCell,
} from "@/components";
import ResolveOrdersModal from "../Orders/ResolveOrdersModal";
import SearchInput from "@/components/SearchInput/SearchInput";
import CloseFilterIcon from "public/img/common/close-filter.svg";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useParamSorting from "@/hooks/useParamSorting";
import Link from "next/link";
import exportArrayToCSV from "@/utils/exportToCSV";
import Button from "@/components/Button";

type StatusOption = { value: string; label: string };
type MethodOption = { value: string; label: React.ReactNode | string };

interface TransactionsTableProps {
  pagination: any;
  data: any[];
  status?: string;
  isLoading?: boolean;
}

const statusOptions: StatusOption[] = [
  { value: "pending", label: "Pending" },
  { value: "processing", label: "Processing" },
  { value: "processed", label: "Processed" },
  { value: "wrong_amount", label: "Wrong Amount" },
  { value: "wrong_amount_waiting", label: "Wrong Amount Waiting" },
  { value: "failed", label: "Failed" },
  { value: "system_error", label: "System Error" },
  { value: "canceled", label: "Canceled" },
  { value: "refund_pending", label: "Refund Pending" },
  { value: "refund_failed", label: "Refund Failed" },
  { value: "refunded", label: "Refunded" },
];

const methodOptions: MethodOption[] = [
  {
    value: "lemon",
    label: (
      <p className="flex items-center gap-2">
        <CreditCardIcon /> Lemon
      </p>
    ),
  },
  {
    value: "heleket",
    label: (
      <p className="flex items-center gap-2">
        <BitcoinIcon /> Heleket
      </p>
    ),
  },
];

const paymentMethods: Record<string, string> = {
  1: "lemon",
  2: "heleket",
};

const formatNumber = (number: number | null | undefined): string => {
  if (number === null || number === undefined) return "-";
  return Number(number).toLocaleString();
};

const TransactionsTable: React.FC<TransactionsTableProps> = ({
  pagination,
  data,
  status,
  isLoading,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<StatusOption | null>(
    null
  );
  const [selectedMethod, setSelectedMethod] = useState<MethodOption | null>(
    null
  );
  const [filterString, setFilter] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const searchParams = useSearchParams();

  const exportOrdersToCSV = () => {
    setLoading(true);
    exportArrayToCSV(filteredData, "transactions");
    setLoading(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  };

  const [sorting, setSorting] = useParamSorting({
    total_amount: "price",
    created: "date",
    id: "id",
  });

  const handleStatusSelect = (option: StatusOption) => {
    setSelectedStatus(option);
  };

  const handleMethodSelect = (option: MethodOption) => {
    setSelectedMethod(option);
  };

  const handleRemoveStatus = () => {
    setSelectedStatus(null);
  };

  const handleRemoveMethod = () => {
    setSelectedMethod(null);
  };

  useEffect(() => {
    setSelectedStatus(
      statusOptions.find((option) => option.value === status) || null
    );
  }, [status]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (params.has("search")) setFilter(params.get("search") || "");
  }, [searchParams.toString()]);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesStatus =
        !selectedStatus || item.status?.toLowerCase() === selectedStatus.value;

      const matchesMethod =
        !selectedMethod || item.provider?.toString() === selectedMethod.value;

      const searchText = filterString.toLowerCase();
      const matchesSearch =
        !searchText ||
        Object.values(item).some((val) =>
          String(val ?? "")
            .toLowerCase()
            .includes(searchText)
        );

      return matchesStatus && matchesMethod && matchesSearch;
    });
  }, [data, selectedStatus, selectedMethod, filterString]);

  const columns = [
    {
      id: "id",
      header: "ID",
      accessorKey: "id",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "user_id",
      header: "User ID",
      accessorKey: "user_id",
      cell: (props: any) => (
        <Link href={`/users/${props.row.original.user_id}`}>
          <ColumnText value={props.getValue()} />
        </Link>
      ),
      enableSorting: false,
    },
    {
      id: "provider",
      header: "Provider",
      accessorKey: "provider",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "quantity",
      header: "Quantity",
      accessorKey: "quantity",
      cell: (props: any) => <ColumnText value={`${props.getValue()}`} />,
    },
    {
      id: "price",
      header: "Price($)",
      accessorKey: "price",
      cell: (props: any) => (
        <ColumnText
          value={`$${formatNumber(parseFloat(props.getValue().toFixed(2)))}`}
        />
      ),
    },
    {
      id: "final_price",
      header: "Final Price($)",
      accessorKey: "final_price",
      cell: (props: any) => (
        <ColumnText
          value={`$${formatNumber(parseFloat(props.getValue().toFixed(2)))}`}
        />
      ),
    },
    {
      id: "coupon_id",
      header: "Coupon ID",
      accessorKey: "coupon_id",
      cell: (props: any) => {
        const couponValue = props.getValue();
        return couponValue ? (
          <ColumnText value={couponValue} />
        ) : (
          <BooleanCell isAdmin={false} />
        );
      },
      enableSorting: false,
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (props: any) => (
        <ColumnText isStatusText={true} value={props.getValue()} />
      ),
      enableSorting: false,
    },
    {
      id: "status_reason",
      header: "Status Reason",
      accessorKey: "status_reason",
      cell: (props: any) => (
        <ColumnText isStatusText={true} value={props.getValue()} />
      ),
      enableSorting: false,
    },
    {
      id: "updated_at",
      header: "Updated At",
      accessorKey: "updated_at",
      cell: (props: any) => (
        <ColumnText isDateFormat value={props.getValue()} />
      ),
    },
    {
      id: "created_at",
      header: "Created At",
      accessorKey: "created_at",
      cell: (props: any) => (
        <ColumnText isDateFormat value={props.getValue()} />
      ),
    },
    {
      id: "provider",
      header: "Payment Method",
      accessorKey: "provider",
      cell: (props: any) => (
        <div className="flex gap-2.5">
          {props.getValue() === "2" ? <BitcoinIcon /> : <CloseFilterIcon />}
          <ColumnText
            value={`${paymentMethods[props.getValue()] ?? "Not Paid Yet"}`}
          />
        </div>
      ),
      enableSorting: false,
    },
    {
      id: "extra",
      header: "",
      accessorKey: "extra",
      cell: (props: any) =>
        props.row.original.label ? (
          <ResolveOrdersModal title={"Transaction"} />
        ) : null,
      enableSorting: false,
    },
  ];

  return (
    <div className="pt-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
      <div className="justify-between rounded-md flex items-center gap-4 flex-col md:flex-row">
        <div className="gap-2.5 flex items-center flex-wrap">
          <FilterBox
            title="Status"
            options={statusOptions}
            onSelect={handleStatusSelect}
            filterKey="status"
          />
          <FilterBox
            title="Method"
            options={methodOptions}
            onSelect={handleMethodSelect}
            filterKey="method"
          />

          {selectedStatus && (
            <div className="flex items-center gap-3 border border-primary-400 p-3 rounded-md">
              <span className="text-primary-400 text-sm">
                {selectedStatus.label}
              </span>
              <button onClick={handleRemoveStatus}>
                <CloseFilterIcon className="text-primary-400" />
              </button>
            </div>
          )}
          {selectedMethod && (
            <div className="flex items-center gap-3 border border-primary-400 p-3 rounded-md">
              <span className="text-primary-400 text-sm">
                {selectedMethod.label}
              </span>
              <button onClick={handleRemoveMethod}>
                <CloseFilterIcon className="text-primary-400" />
              </button>
            </div>
          )}
        </div>
        <div className="flex gap-4">
          <SearchInput
            placeholder="Search"
            value={filterString}
            onChange={handleSearchChange}
          />
          <Button
            className="!py-2 px-4 font-normal"
            onClick={exportOrdersToCSV}
            loading={loading}
          >
            Export
          </Button>
        </div>
      </div>

      <TableDashboard
        sorting={sorting}
        setSorting={setSorting}
        data={filteredData}
        options={pagination}
        columns={columns}
        isLoading={isLoading}
      />
    </div>
  );
};

export default TransactionsTable;
