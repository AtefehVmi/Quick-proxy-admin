"use client";
import React, { useState, useEffect, KeyboardEvent, useMemo } from "react";
import Link from "next/link";
import {
  ColumnText,
  TableDashboard,
  BooleanCell,
  FilterBox,
  Modal,
} from "@/components";
import EditIcon from "public/img/common/edit.svg";
import CloseFilterIcon from "public/img/common/close-filter.svg";
import WhiteDeleteIcon from "public/img/common/white-delete.svg";
import SearchInput from "@/components/SearchInput/SearchInput";
import { deleteUser } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { useRouter, useSearchParams } from "next/navigation";
import useParamSorting from "@/hooks/useParamSorting";
import Button from "@/components/Button";

interface User {
  user_id: string;
  subuser: number;
  balance: number;
  created_at: string;
  updated_at: string;
}

interface UsersTableProps {
  data: User[];
  pagination: any;
  isLoading?: boolean;
}

interface Option {
  value: boolean;
  label: string;
}

const options: Option[] = [
  { value: true, label: "Admin" },
  { value: false, label: "Staff" },
];

const formatNumber = (number: number | null | undefined): string => {
  if (number === null || number === undefined) return "-";
  return Number(number).toLocaleString();
};

const UsersTable: React.FC<UsersTableProps> = ({
  data,
  pagination,
  isLoading,
}) => {
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<Option | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [emailSearch, setEmailSearch] = useState("");
  const [sorting, setSorting] = useParamSorting({
    user_id: "user_id",
    balance: "balance",
    created_at: "created_at",
    updated_at: "updated_at",
  });

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    setEmailSearch(searchParams.get("search") ?? "");
  }, [searchParams]);

  const { fetch: fetchDelete } = useFetch(deleteUser, false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailSearch(e.target.value);
  };

  const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const params = new URLSearchParams(searchParams.toString());

      if (emailSearch.trim()) {
        params.set("search", emailSearch.trim());
      } else {
        params.delete("search");
      }

      router.push(`?${params.toString()}`);
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleDeleteSelectedUsers = () => {
    selectedRowIds.forEach((userId) => {
      fetchDelete(userId)
        .then(() => {
          setIsModalOpen(false);
          setSelectedRowIds([]);
        })
        .catch((err) => console.error(err));
    });
  };

  const handleRowSelect = (userId: string) => {
    setSelectedRowIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSelectAllRows = () => {
    const allRowIds = data.map((row) => row.user_id);
    if (selectedRowIds.length === allRowIds.length) {
      setSelectedRowIds([]);
    } else {
      setSelectedRowIds(allRowIds);
    }
  };
  const filteredData = useMemo(() => {
    if (!emailSearch.trim()) return data;
    return data.filter((user) =>
      user.user_id.toLowerCase().includes(emailSearch.trim().toLowerCase())
    );
  }, [data, emailSearch]);

  const buttons = [
    <Button key="cancel" onClick={handleCloseModal}>
      Cancel
    </Button>,
    <Button
      key="delete"
      className="px-5 py-4 bg-error text-white"
      onClick={handleDeleteSelectedUsers}
    >
      Delete
    </Button>,
  ];

  const handleFilterSelect = (option: Option) => {
    setSelectedFilter(option);
  };

  const handleRemoveFilter = () => {
    setSelectedFilter(null);
    router.push("/users");
  };

  const columns = [
    {
      id: "user_id",
      header: "ID",
      accessorKey: "user_id",
      cell: (props: any) => {
        const userId = props.row.original.user_id;
        return (
          <div className="flex gap-2.5">
            <input
              type="checkbox"
              checked={selectedRowIds.includes(userId)}
              onChange={() => handleRowSelect(userId)}
            />
            <ColumnText value={userId} />
          </div>
        );
      },
      Header: () => (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            onChange={handleSelectAllRows}
            checked={selectedRowIds.length === data.length && data.length > 0}
          />
        </div>
      ),
    },
    {
      id: "balance",
      header: "Balance ($)",
      accessorKey: "balance",
      cell: (props: any) => {
        const value = Number(props.getValue() || 0).toFixed(2);
        return <ColumnText value={`$${formatNumber(Number(value))}`} />;
      },
    },
    {
      id: "subuser",
      header: "Subuser",
      accessorKey: "subuser",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
      enableSorting: false,
    },
    {
      id: "banned_until",
      header: "Banned Until",
      accessorKey: "banned_until",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
      enableSorting: false,
    },
    {
      id: "total_spending",
      header: "Total Spending",
      accessorKey: "total_spending",
      cell: (props: any) => {
        const value = Number(props.getValue() || 0).toFixed(2);
        return <ColumnText value={`$${formatNumber(Number(value))}`} />;
      },
      enableSorting: false,
    },
    {
      id: "total_orders",
      header: "Total Orders",
      accessorKey: "total_orders",
      cell: (props: any) => {
        const value = Number(props.getValue() || 0).toFixed(2);
        return <ColumnText value={`$${formatNumber(Number(value))}`} />;
      },
      enableSorting: false,
    },
    {
      id: "created_at",
      header: "Register Date",
      accessorKey: "created_at",
      cell: (props: any) => (
        <ColumnText isDateFormat value={props.getValue()} />
      ),
    },
    {
      id: "updated_at",
      header: "Last Login",
      accessorKey: "updated_at",
      cell: (props: any) => (
        <ColumnText isDateFormat value={props.getValue()} />
      ),
    },
    {
      id: "actions",
      header: "",
      cell: (props: any) => (
        <div className="flex items-center gap-3">
          <Link href={`/users/${props.row.original.user_id}`}>
            <EditIcon />
          </Link>
        </div>
      ),
      enableSorting: false,
    },
  ];

  return (
    <div className="flex w-full px-2.5 md:px-5 flex-col gap-5">
      {selectedRowIds.length > 0 ? (
        <div className="top-0 bg-error items-center text-white p-4 flex justify-between text-center">
          <p>{selectedRowIds.length} Users selected</p>
          <WhiteDeleteIcon />
        </div>
      ) : (
        <div className="flex md:flex-row flex-col items-center justify-between my-6">
          <SearchInput
            placeholder="Search by ID"
            value={emailSearch}
            onChange={handleSearchChange}
            onKeyDown={handleSearch}
          />
        </div>
      )}
      <Modal
        buttons={buttons}
        className="bg-black-2 rounded-2xl"
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
      >
        <p className="px-8 pb-2.5 text-18 font-medium w-full">
          Are you sure you want to delete {selectedRowIds.length} users?
        </p>
        <div className="px-8 pb-5 gap-6 flex-col w-full flex">
          After the confirmation all information will be removed and all related
          data will become unrecoverable.
        </div>
      </Modal>
      <TableDashboard
        isLoading={isLoading}
        data={filteredData}
        columns={columns}
        sorting={sorting}
        setSorting={setSorting}
        className=""
        tableHeight="400px"
        options={pagination}
      />
    </div>
  );
};

export default UsersTable;
