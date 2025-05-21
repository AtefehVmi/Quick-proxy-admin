"use client";
import React, { useState, useMemo, useEffect } from "react";
import OrdersTable from "./OrdersTable";
import { FilterBox } from "@/components";
import CloseFilterIcon from "public/img/common/close-filter.svg";
import SearchInput from "@/components/SearchInput/SearchInput";
import { useRouter, useSearchParams } from "next/navigation";
import exportArrayToCSV from "@/utils/exportToCSV";
import Button from "@/components/Button";

type StatusValue = "pending" | "completed" | "failed";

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
  product?: string;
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
  { value: 1, label: "Residential (legacy)" },
  { value: 2, label: "Static Residential" },
  { value: 3, label: "Static Datacenter" },
  { value: 4, label: "Sneaker" },
  { value: 5, label: "Mobile/LTE" },
  { value: 6, label: "Rotating Mobile" },
  { value: 7, label: "Rotating Datacenter" },
  { value: 8, label: "Residential" },
];

const statusOptions: StatusOption[] = [
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "failed", label: "failed" },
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
    const productParam = searchParams.get("product");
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
    params.set("product", option.value.toString());
    if (params.has("page")) params.delete("page");
    router.push(`/orders?${params.toString()}`);
  };

  const handleRemoveFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("product");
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
      const matchesProduct =
        !selectedFilter || order.product === selectedFilter.value;
      const matchesStatus =
        !selectedStatus || order.status === selectedStatus.value;

      return matchesSearch && matchesProduct && matchesStatus;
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
            filterKey="product"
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
