"use client";
import React, { useState, useEffect, KeyboardEvent } from "react";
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

// ===== Types =====

interface User {
  id: number;
  email: string;
  balance: number;
  is_active: boolean;
  is_superuser: boolean;
  cpc_referrer: string | null;
  analytics?: {
    referred_survey?: string;
  };
  date_joined: string;
  last_login: string;
}

interface UsersTableProps {
  data: User[];
  pagination: any;
}

interface Option {
  value: boolean;
  label: string;
}

// ===== Component =====

const options: Option[] = [
  { value: true, label: "Admin" },
  { value: false, label: "Staff" },
];

const formatNumber = (number: number | null | undefined): string => {
  if (number === null || number === undefined) return "-";
  return Number(number).toLocaleString();
};

const UsersTable: React.FC<UsersTableProps> = ({ data, pagination }) => {
  const [selectedRowIds, setSelectedRowIds] = useState<number[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<Option | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [emailSearch, setEmailSearch] = useState("");
  const [sorting, setSorting] = useParamSorting({
    id: "id",
    balance: "balance",
    date_joined: "date_joined",
    last_login: "last_login",
  });

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    setEmailSearch(searchParams.get("search") ?? "");
  }, [searchParams]);

  const { fetch: fetchDelete } = useFetch(deleteUser, false);

  const statusMap: Record<string, string> = {
    true: "Active",
    false: "Inactive",
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailSearch(e.target.value);
  };

  const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const params = new URLSearchParams(searchParams.toString());
      params.set("search", emailSearch);
      router.push(`?${params.toString()}`);
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleDeleteSelectedUsers = () => {
    selectedRowIds.forEach((id) => {
      fetchDelete(id)
        .then(() => {
          setIsModalOpen(false);
          setSelectedRowIds([]);
        })
        .catch((err) => console.error(err));
    });
  };

  const handleRowSelect = (id: number) => {
    if (selectedRowIds.includes(id)) {
      setSelectedRowIds(selectedRowIds.filter((rowId) => rowId !== id));
    } else {
      setSelectedRowIds([...selectedRowIds, id]);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSelectAllRows = () => {
    const allRowIds = data.map((row) => row.id);
    if (selectedRowIds.length === allRowIds.length) {
      setSelectedRowIds([]);
    } else {
      setSelectedRowIds(allRowIds);
    }
  };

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

  const handleFilterSelect = (option: any) => {
    setSelectedFilter(option);
  };

  const handleRemoveFilter = () => {
    setSelectedFilter(null);
    router.push("/users");
  };

  const columns = [
    {
      id: "id",
      header: "ID",
      accessorKey: "id",
      cell: (props: any) => (
        <div className="flex gap-2.5">
          <input
            type="checkbox"
            checked={selectedRowIds.includes(props.row.original.id)}
            onChange={() => handleRowSelect(props.row.original.id)}
          />
          <ColumnText value={props.getValue()} />
        </div>
      ),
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
      id: "email",
      header: "Email",
      accessorKey: "email",
      cell: (props: any) => (
        <Link
          href={`users/${props.row.original.id}`}
          className="text-lightBlue"
        >
          <ColumnText value={props.getValue()} />
        </Link>
      ),
      enableSorting: false,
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
      id: "is_active",
      header: "Status",
      accessorKey: "is_active",
      cell: (props: any) => (
        <ColumnText
          isStatusText={true}
          value={statusMap[String(props.getValue())]}
        />
      ),
      enableSorting: false,
    },
    {
      id: "is_superuser",
      header: "Admin",
      accessorKey: "is_superuser",
      cell: (props: any) => <BooleanCell isAdmin={props.getValue()} />,
      enableSorting: false,
    },
    {
      id: "cpc_referrer",
      header: "Cpc Referrer",
      accessorKey: "cpc_referrer",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
      enableSorting: false,
    },
    {
      id: "survey",
      header: "Survey",
      accessorKey: "analytics.referred_survey",
      cell: (props: any) => <ColumnText value={props.getValue()} />,
      enableSorting: false,
    },
    {
      id: "date_joined",
      header: "Register Date",
      accessorKey: "date_joined",
      cell: (props: any) => (
        <ColumnText isDateFormat value={props.getValue()} />
      ),
    },
    {
      id: "last_login",
      header: "Last Login",
      accessorKey: "last_login",
      cell: (props: any) => (
        <ColumnText isDateFormat value={props.getValue()} />
      ),
    },
    {
      id: "actions",
      header: "",
      accessorKey: "id",
      cell: (props: any) => (
        <div className="flex items-center gap-3">
          <Link href={`users/${props.row.original.id}`}>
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
        <div className="flex md:flex-row flex-col items-center justify-between">
          <div className="justify-start rounded-md my-6 flex items-center gap-4">
            <FilterBox
              title="Status"
              options={options}
              onSelect={handleFilterSelect}
              filterKey="is_superuser"
            />
            {selectedFilter && (
              <div className="flex items-center gap-3 bg-primaryBlue/5 border border-primary-400 p-3">
                <span className="text-primary-400 text-sm">
                  {selectedFilter.label}
                </span>
                <button onClick={handleRemoveFilter}>
                  <CloseFilterIcon className="text-primary-400" />
                </button>
              </div>
            )}
          </div>
          <SearchInput
            placeholder="Search"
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
        data={data}
        columns={columns}
        isLoading={false}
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
