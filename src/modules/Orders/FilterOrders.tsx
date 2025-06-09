"use client";
import React, { useState, useMemo, useEffect } from "react";
import OrdersTable from "./OrdersTable";
import { FilterBox } from "@/components";
import CloseFilterIcon from "public/img/common/close-filter.svg";
import SearchInput from "@/components/SearchInput/SearchInput";
import { useRouter, useSearchParams } from "next/navigation";
import exportArrayToCSV from "@/utils/exportToCSV";
import Button from "@/components/Button";

type StatusValue =
  | "pending"
  | "processing"
  | "processed"
  | "wrong_amount"
  | "wrong_amount_waiting"
  | "failed"
  | "system_error"
  | "canceled"
  | "refund_pending"
  | "refund_failed"
  | "refunded";

type StatusOption = {
  value: StatusValue;
  label: string;
};

type FilterOption = {
  value: number;
  label: string;
};

type InitialParams = {
  page?: string;
  pageSize?: string;
  plan_id?: string;
  status?: StatusValue;
  ordering?: string;
  search?: string;
};

type FilterOrdersProps = {
  orders: any[];
  pagination: { count: number };
  initialParams: InitialParams;
  isLoading?: boolean;
  tableHeight?: string;
};

const filterOptions: FilterOption[] = [
  { value: 20, label: "Rotating Residential" },
  { value: 9, label: "Static Residential (ISP)" },
  { value: 21, label: "Mobile/LTE" },
];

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

const FilterOrders: React.FC<FilterOrdersProps> = ({
  orders,
  pagination,
  initialParams,
  isLoading,
  tableHeight,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filterString, setFilter] = useState(
    () => searchParams.get("search") ?? ""
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFilter(searchParams.get("search") ?? "");
  }, [searchParams]);

  const selectedFilter = useMemo(() => {
    const productParam = searchParams.get("plan_id");
    return (
      filterOptions.find((option) => option.value === Number(productParam)) ??
      null
    );
  }, [searchParams]);

  const selectedStatus = useMemo(() => {
    const statusParam = searchParams.get("status") as StatusValue | null;
    return statusOptions.find((option) => option.value === statusParam) ?? null;
  }, [searchParams]);

  const exportOrdersToCSV = () => {
    setLoading(true);
    exportArrayToCSV(filteredOrders, "orders");
    setLoading(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const params = new URLSearchParams(searchParams.toString());

      if (filterString.trim()) {
        params.set("search", filterString.trim());
      } else {
        params.delete("search");
      }

      if (params.has("page")) params.delete("page");

      router.push(`/orders?${params.toString()}`);
    }
  };

  const handleFilterSelect = (option: FilterOption) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("plan_id", option.value.toString());
    if (params.has("page")) params.delete("page");
    router.push(`/orders?${params.toString()}`);
  };

  const handleRemoveFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("plan_id");
    params.delete("page");
    router.push(`/orders?${params.toString()}`);
  };

  const handleStatusSelect = (option: StatusOption) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("status", option.value);
    params.delete("page");
    router.push(`/orders?${params.toString()}`);
  };

  const handleRemoveStatus = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("status");
    params.delete("page");
    router.push(`/orders?${params.toString()}`);
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        !filterString ||
        order.user_id?.toString().includes(filterString.trim());
      const matchesPlan =
        !selectedFilter || order.plan_id === selectedFilter.value;
      const matchesStatus =
        !selectedStatus || order.status === selectedStatus.value;

      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [orders, filterString, selectedFilter, selectedStatus]);

  return (
    <div className="pt-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
      <div className="flex md:flex-row flex-col gap-4 justify-between rounded-md my-6 items-center">
        <div className="gap-2.5 flex items-center">
          <FilterBox
            onSelect={handleFilterSelect}
            options={filterOptions}
            title="Filter"
            filterKey="plan_id"
          />
          {selectedFilter && (
            <div className="flex items-center gap-3 justify-between border border-primary-400 p-3">
              <span className="text-primary-400 text-sm">
                {selectedFilter.label}
              </span>
              <button onClick={handleRemoveFilter}>
                <CloseFilterIcon className="text-primary-400" />
              </button>
            </div>
          )}
          <FilterBox
            onSelect={handleStatusSelect}
            options={statusOptions}
            title="Status"
            filterKey="status"
          />
          {selectedStatus && (
            <div className="flex justify-between items-center gap-3 bg-transparent border border-primary-400 p-3">
              <span className="text-primary-400 text-sm">
                {selectedStatus.label}
              </span>
              <button onClick={handleRemoveStatus}>
                <CloseFilterIcon className="text-primary-400" />
              </button>
            </div>
          )}
        </div>
        <div className="flex gap-4">
          <SearchInput
            placeholder="Search by User ID"
            value={filterString}
            onChange={handleSearchChange}
            onKeyDown={handleSearch}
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
      <OrdersTable
        tableHeight={tableHeight}
        isLoading={isLoading}
        data={filteredOrders}
        pagination={pagination}
      />
    </div>
  );
};

export default FilterOrders;
