"use client";
import React from "react";
import { Table, Pagination } from "..";

const TableDashboard = ({
	data,
	columns,
	title,
	children,
	className,
	isLoading,
	tableClassName,
	tableHeight,
	options,
	messageNoData,
	noPagination,
	sorting,
	setSorting,
}) => {
	return (
		<div
			className={`h-full flex flex-col gap-14 pb-5 justify-between  rounded-10 bg-white ${
				className ?? ""
			}`}
		>
			<div className="">
				{isLoading ? (
					<table className="w-full mt-1">{/* <TableSkeleton /> */}</table>
				) : (
					<Table
						data={data}
						columns={columns}
						className={tableClassName}
						sorting={sorting}
						setSorting={setSorting}
						tableHeight={tableHeight}
						messageNoData={messageNoData ?? "No Data Available"}
					/>
				)}
			</div>
			<div className="">
				{!noPagination && (
					<Pagination isDataAvailable={!!data?.length} options={options} />
				)}
			</div>
		</div>
	);
};

export default TableDashboard;
