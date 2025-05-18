import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  flexRender,
} from "@tanstack/react-table";
import style from "./Table.module.css";

interface TableProps {
  data: any[];
  columns: any[];
  className?: string;
  tableHeight?: string;
  sorting: { id: string; desc: boolean }[];
  setSorting: React.Dispatch<
    React.SetStateAction<{ id: string; desc: boolean }[]>
  >;
  messageNoData: string;
}

function Table({
  data,
  columns,
  className,
  tableHeight,
  sorting,
  setSorting,
  messageNoData,
}: TableProps) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    manualSorting: true,
    state: {
      sorting,
    },
    onSortingChange: (updater) => {
      setSorting(updater);
    },
    isMultiSortEvent: () => true,
  });

  return (
    <div
      style={{ height: tableHeight }}
      className={`flex flex-col gap-4 overflow-y-auto max-w-full ${tableHeight} ${style.scrollbar}`}
    >
      <div>
        <table
          className={`w-full text-sm overflow-scroll whitespace-nowrap relative ${
            className ?? ""
          } ${style.table}`}
        >
          <thead className="border-b border-black-border">
            {table?.getHeaderGroups()?.map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className={`h-14 bg-black-2 mx-4 xl:mx-7 py-5`}
              >
                {headerGroup?.headers?.map((header) => {
                  return (
                    <th
                      className={`last:pr-0 text-sm leading-7 text-grey-700`}
                      key={header.id}
                      colSpan={header.colSpan}
                    >
                      {header.isPlaceholder ? null : (
                        <div
                          className={`flex justify-start px-2 3xl:px-4 0 text-sm space-x-3 h-full w-full font-medium ${
                            header.column.getCanSort()
                              ? "cursor-pointer select-none"
                              : ""
                          }`}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <p className="mx-4">
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                          </p>
                          {header.column.getIsSorted() && (
                            <div
                              className={`w-4 h-4 ${
                                header.column.getIsSorted() === "desc"
                                  ? "rotate-0"
                                  : "rotate-180"
                              }`}
                            >
                              {/* <Image fill src="/chevron-down.svg" /> */}
                            </div>
                          )}
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody className={style.body} style={{ maxHeight: tableHeight }}>
            {data?.length !== 0 ? (
              table?.getRowModel()?.rows?.map((row) => {
                return (
                  <React.Fragment key={row.id}>
                    <tr key={row.id} className="w-full z-10 px-4 3xl:px-7">
                      {row.getVisibleCells().map((cell) => {
                        return (
                          <td
                            key={cell.id}
                            className={`px-2 text-grey-100 text-sm 3xl:px-4 py-0.5 md:py-1 xl:py-4 border-b border-black-border`}
                          >
                            <div
                              className={`flex justify-start fist:ml-4 ml-7`}
                            >
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext()
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td>
                        <p className="mt-3"></p>
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })
            ) : (
              <tr>
                <td colSpan={columns?.length} className="w-full">
                  <div className="relative">
                    <div className="centered flex justify-center pt-[1rem]">
                      {messageNoData}
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;
