"use client";
import Link from "next/link";
import {
  ColumnText,
  TableDashboard,
  BooleanCell,
  FilterBox,
} from "@/components";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import BitcoinIcon from "public/img/common/bitcoin.svg";
import CreditCardIcon from "public/img/common/credit-card.svg";

interface Option {
  value: number;
  label: string;
}

interface UserPlansTableProps {
  pagination: any;
  data: any[];
  userEmail: string;
}

const productOptions: Option[] = [
  { value: 1, label: "Residential (legacy)" },
  { value: 2, label: "Static Residential" },
  { value: 3, label: "Static Datacenter" },
  { value: 4, label: "Sneaker" },
  { value: 5, label: "Mobile/LTE" },
  { value: 6, label: "Rotating Mobile" },
  { value: 7, label: "Rotating Datacenter" },
  { value: 8, label: "Residential" },
];

function UserPlansTable({ pagination, data, userEmail }: UserPlansTableProps) {
  const [selectedFilter, setSelectedFilter] = useState<Option | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  console.log(data);

  const hasPlan = (name: string): boolean => {
    return [
      "Static Residential",
      "Static Datacenter",
      "Sneaker Proxies",
    ].includes(name);
  };

  const handleFilterSelect = (option: Option): void => {
    setSelectedFilter(option);
    const params = new URLSearchParams(searchParams);
    params.set("product", option.value.toString());
    if (params.has("page")) params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const handleRemoveFilter = (): void => {
    setSelectedFilter(null);
    const params = new URLSearchParams(searchParams);
    if (params.has("product")) params.delete("product");
    if (params.has("page")) params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const getIcon = (method: string) => {
    return method === "2" ? <BitcoinIcon /> : <CreditCardIcon />;
  };

  useEffect(() => {
    const initialProduct = searchParams.get("product");
    if (initialProduct) {
      const selectedOption = productOptions.find(
        (option) => option.value === +initialProduct
      );
      setSelectedFilter(selectedOption ?? null);
    }
  }, [searchParams]);

  const columns = [
    {
      id: "id",
      header: "ID",
      accessorKey: "id",
      cell: (props: any) => (
        <Link href={`/orders?search=${userEmail}`}>
          <ColumnText value={props.getValue()} />
        </Link>
      ),
    },
    {
      id: "product_id",
      header: "Product",
      accessorKey: "product_id",
      cell: (props: any) => (
        <ColumnText
          value={
            props.getValue() === "balance" ? (
              <p className="flex gap-2">
                Top Up {getIcon(props.row.original.payment_method)}
              </p>
            ) : (
              <p className="flex gap-2">
                {props.getValue()}
                {hasPlan(props.getValue()) &&
                  ` (${props.row.original.plan_name})`}
              </p>
            )
          }
        />
      ),
    },
    {
      id: "plan_id",
      header: "Plan ID",
      accessorKey: "plan_id",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "quantity",
      header: "Quantity",
      accessorKey: "quantity",
      cell: (props: any) => <ColumnText value={`${props.getValue()}`} />,
    },
    {
      id: "provider",
      header: "Provider",
      accessorKey: "provider",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "type",
      header: "Type",
      accessorKey: "type",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "price",
      header: "Price($)",
      accessorKey: "price",
      cell: (props: any) => (
        <ColumnText value={`$${+parseFloat(props.getValue()).toFixed(2)}`} />
      ),
    },
    {
      id: "final_price",
      header: "Final Price($)",
      accessorKey: "final_price",
      cell: (props: any) => (
        <ColumnText value={`$${+parseFloat(props.getValue()).toFixed(2)}`} />
      ),
    },
    {
      id: "coupon_id",
      header: "Coupon ID",
      accessorKey: "coupon_id",
      cell: (props: any) =>
        props.getValue() ?? <BooleanCell isAdmin={props.getValue()} />,
      enableSorting: false,
    },
    {
      id: "location_id",
      header: "Location ID",
      accessorKey: "location_id",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (props: any) => (
        <ColumnText isStatusText={true} value={props.getValue()} />
      ),
    },
    {
      id: "status_reason",
      header: "Status Reason",
      accessorKey: "status_reason",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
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
      id: "updated_at",
      header: "Updated At",
      accessorKey: "updated_at",
      cell: (props: any) => (
        <ColumnText isDateFormat value={props.getValue()} />
      ),
    },
  ];

  return (
    <div className="pt-6 flex w-full flex-col gap-5 bg-black-2">
      <p className="p-5 text-grey-600">Transactions</p>{" "}
      {data?.length ? (
        <TableDashboard
          data={data}
          columns={columns}
          isLoading={false}
          options={pagination}
          className={`border-b border-black-border border-x`}
        />
      ) : (
        <p className="p-5 text-[14px]">No orders!</p>
      )}
    </div>
  );
}

export default UserPlansTable;
