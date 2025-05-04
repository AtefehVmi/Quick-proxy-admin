"use client";
import React, { useState, useEffect } from "react";
import OrdersTable from "./OrdersTable";
import { FilterBox } from "@/components";
import Image from "next/image";
import CloseFilterIcon from "public/img/common/close-filter.svg";
import SearchInput from "@/components/SearchInput/SearchInput";
import { useRouter, useSearchParams } from "next/navigation";
import exportArrayToCSV from "@/utils/exportToCSV";
import Button from "@/components/Button";

// ✅ Types
type StatusValue = "pending" | "completed" | "rejected";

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
  { value: "rejected", label: "Rejected" },
];

const FilterOrders: React.FC<FilterOrdersProps> = ({
  orders,
  pagination,
  initialParams,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption | null>(
    null
  );
  const [selectedStatus, setSelectedStatus] = useState<StatusOption | null>(
    null
  );
  const [filterString, setFilter] = useState(initialParams?.search ?? "");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  const exportOrdersToCSV = () => {
    setLoading(true);
    exportArrayToCSV(orders, "orders");
    setLoading(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const statusParam = params.get("status") as StatusValue | null;
    const productParam = params.get("product");

    setSelectedStatus(
      statusOptions.find((option) => option.value === statusParam) ?? null
    );
    setSelectedFilter(
      filterOptions.find((option) => option.value === Number(productParam)) ??
        null
    );
    setFilter(params.get("search") ?? "");
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const initialParams = searchParams.toString();
      const params = new URLSearchParams(initialParams);
      params.set("search", filterString);
      // reset page param
      if (params.has("page")) params.delete("page");
      router.push(`?${params.toString()}`);
    }
  };

  const handleFilterSelect = (option: FilterOption) => {
    setSelectedFilter(option);
  };

  const handleRemoveFilter = () => {
    setSelectedFilter(null);
    const params = new URLSearchParams(searchParams);
    if (params.has("product")) params.delete("product");
    if (params.has("page")) params.delete("page");
    router.push(`/orders?${params.toString()}`);
  };

  const handleStatusSelect = (option: StatusOption) => {
    setSelectedStatus(option);
  };

  const handleRemoveStatus = () => {
    setSelectedStatus(null);
    const params = new URLSearchParams(searchParams);
    if (params.has("status")) params.delete("status");
    if (params.has("page")) params.delete("page");
    router.push(`/orders?${params.toString()}`);
  };

  useEffect(() => {
    if (initialParams?.product !== undefined) {
      setSelectedFilter(
        filterOptions.find(
          (option) => option.value === Number(initialParams.product)
        ) ?? null
      );
    }
    if (initialParams?.status) {
      setSelectedStatus(
        statusOptions.find((option) => option.value === initialParams.status) ??
          null
      );
    }
  }, [initialParams]);

  return (
    <div className="pt-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
      <div className="flex md:flex-row flex-col gap-4 justify-between rounded-md my-6 items-center">
        <div className="gap-2.5 flex items-center">
          <FilterBox
            onSelect={handleFilterSelect}
            options={filterOptions}
            title={"Filter"}
            filterKey={"product"}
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
            title={"Status"}
            filterKey={"status"}
          />
          {selectedStatus && (
            <div className="flex justify-between items-center gap-3 bg-primaryBlue/5 border border-primaryBlue p-3 rounded-md">
              <span className="text-primaryBlue text-sm">
                {selectedStatus.label}
              </span>
              <button onClick={handleRemoveStatus}>
                <CloseFilterIcon />
              </button>
            </div>
          )}
        </div>
        <div className="flex gap-4">
          <SearchInput
            placeholder={"Search"}
            value={filterString}
            onChange={handleSearchChange}
            onKeyDown={handleSearch}
          />
          <Button
            className={"!py-2 px-4 font-normal"}
            onClick={exportOrdersToCSV}
            loading={loading}
          >
            Export
          </Button>
        </div>
      </div>
      <OrdersTable data={orders} pagination={pagination} />
    </div>
  );
};

export default FilterOrders;
