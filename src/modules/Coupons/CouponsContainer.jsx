"use client";

import React, { useMemo, useState } from "react";
import SearchInput from "@/components/SearchInput/SearchInput";
import { Button, ColumnText, TableDashboard } from "@/components";
import NewCouponModal from "./NewCouponModal";
import { createColumnHelper } from "@tanstack/react-table";
import EditIcon from "public/img/common/edit.svg";
import { useRouter } from "next/navigation";
import useParamSorting from "@/hooks/useParamSorting";
import Image from "next/image";
import CouponModal from "./CouponModal";

const columnHelper = createColumnHelper();

function CouponsContainer({ coupons, pagination }) {
	const [selectedCoupon, setSelectedCoupon] = useState();
	const [sorting, setSorting] = useParamSorting({
		id: "id",
		code: "code",
		discount_type: "discount_type",
		discount: "discount",
		valid_from: "from",
		valid_to: "to",
		max_uses_per_user: "max_per_user",
		max_global_uses: "usage_count",
	});

	const handleEdit = (row) => {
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
			columnHelper.accessor("valid_from", {
				id: "from",
				header: "Valid from",
				cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
			}),
			columnHelper.accessor("valid_to", {
				id: "to",
				header: "Valid to",
				cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
			}),
			columnHelper.accessor("max_uses_per_user", {
				id: "max_per_user",
				header: "Max use per user",
				cell: (props) => <ColumnText value={props.getValue()} />,
			}),
			columnHelper.accessor("total_usage", {
				id: "usage_count",
				header: "Usage count",
				cell: (props) => {
					const content =
						parseInt(props.getValue()) !== -1 ? props.getValue() : "No usage";
					return <ColumnText value={content} />;
				},
			}),
			columnHelper.accessor("", {
				id: "action",
				header: "",
				cell: (props) => {
					return (
						<Button
							className={"!py-0"}
							onClick={() => handleEdit(props.row.original)}
						>
							<Image src={EditIcon} />
						</Button>
					);
				},
			}),
		],
		[]
	);

	return (
		<div className="bg-white h-[calc(100vh-73px)] py-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
			<div className="flex md:flex-row flex-col gap-4 justify-between rounded-md m-6 items-center">
				<SearchInput />
				<NewCouponModal />
			</div>
			<CouponModal
				isOpen={!!selectedCoupon}
				handleClose={handleCloseEdit}
				initialData={selectedCoupon}
			/>
			<TableDashboard
				data={coupons?.results}
				columns={couponsColumnDef}
				className={`border-b border-x`}
				sorting={sorting}
				setSorting={setSorting}
				options={pagination}
			/>
		</div>
	);
}

export default CouponsContainer;
