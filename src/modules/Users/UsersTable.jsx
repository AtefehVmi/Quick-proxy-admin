"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
	ColumnText,
	TableDashboard,
	BooleanCell,
	FilterBox,
	Modal,
	Button,
} from "@/components";
import editIcon from "/public/img/common/edit.svg";
import deleteIcon from "/public/img/common/delete.svg";
import Image from "next/image";
import closeFilterIcon from "/public/img/common/close-filter.svg";
import whiteDeleteIcon from "/public/img/common/white-delete.svg";
import SearchInput from "@/components/SearchInput/SearchInput";
import { deleteUser, getUsers } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { useRouter, useSearchParams } from "next/navigation";
import useParamSorting from "@/hooks/useParamSorting";

const options = [
	{ value: true, label: "Admin" },
	{ value: false, label: "Staff" },
];
const formatNumber = (number) => {
	if (number === null || number === undefined) return "-";
	return Number(number).toLocaleString();
};

const UsersTable = ({ data, pagination }) => {
	const [selectedRowIds, setSelectedRowIds] = useState([]);
	const [selectedFilter, setSelectedFilter] = useState(null);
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
		setEmailSearch(searchParams.get("search"));
	}, [searchParams.get("search")]);

	const {
		fetch: fetchDelete,
		data: deleteData,
		loading,
		error,
	} = useFetch(deleteUser, false);

	const statusMap = {
		true: "Active",
		false: "Inactive",
	};

	const handleSearchChange = (e) => {
		setEmailSearch(e.target.value);
	};

	const handleSearch = (e) => {
		if (e.key === "Enter") {
			const initialParams = searchParams.toString();
			const params = new URLSearchParams(initialParams);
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
				.catch((err) => console.log(err));
		});
	};

	const handleRowSelect = (id) => {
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
		const allRowIds = users.map((row) => row.id);
		if (selectedRowIds.length === allRowIds.length) {
			setSelectedRowIds([]);
		} else {
			setSelectedRowIds(allRowIds);
		}
	};

	const buttons = [
		<Button key={"cancel"} onClick={handleCloseModal}>
			Cancel
		</Button>,
		<Button
			key={"delete"}
			className={"px-5 py-4 bg-error text-white"}
			onClick={handleDeleteSelectedUsers}
		>
			Delete
		</Button>,
	];

	const handleFilterSelect = (option) => {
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
			cell: (props) => (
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
						checked={selectedRowIds.length === users.length && users.length > 0}
					/>
				</div>
			),
		},
		{
			id: "email",
			header: "Email",
			accessorKey: "email",
			cell: (props) => (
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
			cell: (props) => (
				<ColumnText
					value={`$${formatNumber(parseFloat(props.getValue()).toFixed(2))}`}
				/>
			),
		},
		{
			id: "is_active",
			header: "Status",
			accessorKey: "is_active",
			cell: (props) => (
				<ColumnText isStatusText={true} value={statusMap[props.getValue()]} />
			),
			enableSorting: false,
		},
		{
			id: "is_superuser",
			header: "Admin",
			accessorKey: "is_superuser",
			cell: (props) => <BooleanCell isAdmin={props.getValue()} />,
			enableSorting: false,
		},
		{
			id: "cpc_referrer",
			header: "Cpc Referrer",
			accessorKey: "cpc_referrer",
			cell: (props) => <ColumnText value={props.getValue()} />,
			enableSorting: false,
		},
		{
			id: "survey",
			header: "Survey",
			accessorKey: "analytics.referred_survey",
			cell: (props) => <ColumnText value={props.getValue()} />,
			enableSorting: false,
		},
		{
			id: "date_joined",
			header: "Register Date",
			accessorKey: "date_joined",
			cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
		},
		{
			id: "last_login",
			header: "Last Login",
			accessorKey: "last_login",
			cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
		},
		{
			id: "actions",
			header: "",
			accessorKey: "id",
			cell: (props) => (
				<div className="flex items-center gap-3">
					<Link href={`users/${props.row.original.id}`}>
						<Image alt="Edit" src={editIcon} />
					</Link>
				</div>
			),
			enableSorting: false,
		},
	];

	return (
		<div className="flex w-full px-2.5 md:px-5 flex-col gap-5">
			{selectedRowIds.length > 0 ? (
				<div className="top-0 bg-error items-center rounded-10 text-white p-4 flex justify-between text-center">
					<p>{selectedRowIds.length} Users selected</p>
					<Image
						alt=""
						width={20}
						height={20}
						src={whiteDeleteIcon}
						onClick={handleOpenModal}
					/>
				</div>
			) : (
				<div className="flex md:flex-row flex-col items-center justify-between">
					<div className="justify-start rounded-md m-6 flex items-center gap-4">
						<FilterBox
							title={"Status"}
							options={options}
							onSelect={handleFilterSelect}
							filterKey="is_superuser"
						/>
						{selectedFilter && (
							<div className="flex items-center gap-3 bg-primaryBlue/5 border border-primaryBlue p-3 rounded-md">
								<span className="text-primaryBlue text-sm">
									{selectedFilter.label}
								</span>
								<button>
									<Image
										src={closeFilterIcon}
										width={10}
										height={10}
										alt=""
										onClick={handleRemoveFilter}
									/>
								</button>
							</div>
						)}
					</div>
					<SearchInput
						placeholder={"Search"}
						value={emailSearch}
						onChange={handleSearchChange}
						onKeyDown={handleSearch}
					/>
				</div>
			)}
			<Modal
				buttons={buttons}
				className={`bg-white rounded-2xl`}
				isOpen={isModalOpen}
				handleClose={handleCloseModal}
				// title={"Resolve Payment"}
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
				className={`border`}
				height={"400px"}
				options={pagination}
			/>
		</div>
	);
};

export default UsersTable;
