import React from "react";
import { Table, Pagination } from "..";
import Loader from "../Loader";
import TableSkeleton from "../TableSkeleton";

interface TableDashboardProps {
  data: any[];
  columns: any[];
  title?: string;
  children?: React.ReactNode;
  className?: string;
  isLoading?: boolean;
  tableClassName?: string;
  tableHeight?: string;
  options?: any;
  messageNoData?: string;
  noPagination?: boolean;
  sorting?: any;
  setSorting?: any;
}

const TableDashboard: React.FC<TableDashboardProps> = ({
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
      className={`h-full flex flex-col gap-14 pb-5 justify-between bg-black-2 ${
        className ?? ""
      }`}
    >
      <div className="">
        {title && <p className="text-grey-600 py-6 px-5">{title}</p>}
        {isLoading ? (
          <table className="w-full mt-1">
            <TableSkeleton />
          </table>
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
