"use client";
import Link from "next/link";
import { ColumnText, TableDashboard, BooleanCell } from "@/components";
import ResolveOrdersModal from "./ResolveOrdersModal";
import useParamSorting from "@/hooks/useParamSorting";

const formatNumber = (number) => {
	if (number === null || number === undefined) return "-";
	return Number(number).toLocaleString();
};

const OrdersTable = ({ data, pagination }) => {
	const [sorting, setSorting] = useParamSorting({
		id: "id",
		quantity: "quantity",
		total_amount: "total_amount",
		updated: "updated",
	});

	const columns = [
		{
			id: "id",
			header: "ID",
			accessorKey: "id",
			cell: (props) => <ColumnText value={props.getValue()} />,
		},
		{
			id: "user_email",
			header: "Email",
			accessorKey: "user_email",
			cell: (props) => (
				<Link href={`/users/${props.row.original.user_id}`}>
					<ColumnText value={props.getValue()} />
				</Link>
			),
			enableSorting: false,
		},
		{
			id: "product_name",
			header: "Product",
			accessorKey: "product_name",
			cell: (props) => (
				<ColumnText value={props.getValue()} className={"capitalize"} />
			),
			enableSorting: false,
		},
		{
			id: "plan_name",
			header: "Plan",
			accessorKey: "plan_name",
			cell: (props) => <ColumnText value={`${props.getValue() ?? "-"}`} />,
			enableSorting: false,
		},
		{
			id: "quantity",
			header: "Amount",
			accessorKey: "quantity",
			cell: (props) => <ColumnText value={`${props.getValue()}`} />,
		},
		{
			id: "total_amount",
			header: "Price($)",
			accessorKey: "total_amount",
			cell: (props) => (
				<ColumnText
					value={`$${formatNumber(parseFloat(props.getValue()).toFixed(2))}`}
				/>
			),
		},
		{
			id: "coupon",
			header: "Coupon",
			accessorKey: "coupon_code",
			cell: (props) =>
				props.getValue() ?? <BooleanCell isAdmin={props.getValue()} />,
			enableSorting: false,
		},
		{
			id: "status",
			header: "Status",
			accessorKey: "status",
			cell: (props) => (
				<ColumnText isStatusText={true} value={props.getValue()} />
			),
			enableSorting: false,
		},
		{
			id: "updated",
			header: "Date",
			accessorKey: "updated",
			cell: (props) => <ColumnText isDateFormat value={props.getValue()} />,
		},
		{
			id: "extra",
			header: "",
			accessorKey: "extra",
			cell: (props) =>
				props.row.original.label ? (
					<ResolveOrdersModal title={"Order"} />
				) : null,
			enableSorting: false,
		},
	];
	return (
		<TableDashboard
			data={data}
			columns={columns}
			isLoading={false}
			sorting={sorting}
			setSorting={setSorting}
			// tableHeight="400px"
			options={pagination}
			className={`border-b border-x border-borderGray`}
		/>
	);
};

export default OrdersTable;
