"use client";
import { useState, useEffect, JSX } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import style from "./pagination.module.css";

// import nextIcon from "public/icons/next.svg";
import NextIcon from "public/icons/next.svg";
import PrevIcon from "public/icons/prev.svg";
import LastPage from "public/icons/last-page.svg";
import FirstPage from "public/icons/first-page.svg";
import PaginationButton from "./PaginationButton";

interface PaginationOptions {
  count: number;
}

interface PaginationProps {
  value: any; // Adjust based on the actual type for 'value' if you know
  options: PaginationOptions;
  isDataAvailable: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  value,
  options,
  isDataAvailable,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [totalPages, setTotalPages] = useState<number>(1);

  const pathname = usePathname();

  useEffect(() => {
    setTotalPages(Math.ceil(options?.count / pageSize));
  }, [options, pageSize]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const newPageNumber = Number(params.get("page") ?? 1);
    const newPageSize = Number(params.get("pageSize") ?? 20);
    setCurrentPage(newPageNumber);
    setPageSize(newPageSize);
  }, [searchParams.toString()]);

  const handlePageChange = (pageNumber: number) => {
    const params = new URLSearchParams(searchParams);

    params.has("page")
      ? params.set("page", pageNumber.toString())
      : params.append("page", pageNumber.toString());

    setCurrentPage(pageNumber);
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  const handleSetLimit = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLimit = Number(e.target.value);

    const params = new URLSearchParams(searchParams);
    params.set("pageSize", newLimit.toString());

    setPageSize(newLimit);
    setCurrentPage(1);
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  const pageNumberButtons = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => (
        <PaginationButton
          key={i + 1}
          pageNumber={i + 1}
          currentPage={currentPage}
          onClick={handlePageChange}
        />
      ));
    } else {
      const pages: JSX.Element[] = [];
      if (currentPage > 2) {
        pages.push(
          <PaginationButton
            key={1}
            pageNumber={1}
            currentPage={currentPage}
            onClick={handlePageChange}
          />
        );
        pages.push(
          <span
            key="start-ellipsis"
            className="px-3.5 py-2 h-full text-sm font-medium"
          >
            ...
          </span>
        );
      }
      if (currentPage > 1) {
        pages.push(
          <PaginationButton
            key={currentPage - 1}
            pageNumber={currentPage - 1}
            currentPage={currentPage}
            onClick={handlePageChange}
          />
        );
      }
      pages.push(
        <PaginationButton
          key={currentPage}
          pageNumber={currentPage}
          currentPage={currentPage}
          onClick={handlePageChange}
        />
      );
      if (currentPage < totalPages) {
        pages.push(
          <PaginationButton
            key={currentPage + 1}
            pageNumber={currentPage + 1}
            currentPage={currentPage}
            onClick={handlePageChange}
          />
        );
      }
      if (currentPage < totalPages - 1) {
        pages.push(
          <span
            key="end-ellipsis"
            className="px-3.5 py-2 h-full text-sm font-medium"
          >
            ...
          </span>
        );
        pages.push(
          <PaginationButton
            key={totalPages}
            pageNumber={totalPages}
            currentPage={currentPage}
            onClick={handlePageChange}
          />
        );
      }
      return pages;
    }
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row-reverse gap-5 lg:gap-12 px-5 lg:px-12 pt-6 pb-5 -mt-12">
      <div
        className="flex items-center justify-center px-3"
        style={{ borderRadius: "3px" }}
      >
        <button
          className="h-full pr-3"
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
        >
          <FirstPage />
        </button>
        <button
          className="px-3 h-full"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <PrevIcon />
        </button>
        <span className="flex items-center text-sm ">
          {pageNumberButtons()}
        </span>
        <button
          className="px-3"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <NextIcon />
        </button>
        <button
          className="h-full pl-3"
          onClick={() => handlePageChange(totalPages)}
          disabled={currentPage === totalPages}
        >
          <LastPage />
        </button>
      </div>
      <div className="flex gap-2.5 items-center">
        <select
          value={pageSize}
          onChange={handleSetLimit}
          className={style.select}
        >
          {[10, 15, 20, 25, 30, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
      <div className="grow">
        <p className="text-sm">
          Showing{" "}
          <span className="font-medium">{isDataAvailable ? pageSize : 0}</span>{" "}
          of {options.count}
        </p>
      </div>
    </div>
  );
};

export default Pagination;
