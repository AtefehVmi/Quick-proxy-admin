import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import StatusIcon from "public/img/common/filter-icon.svg";
import FilterIcon from "public/img/common/filter.svg";
import { useRouter, useSearchParams } from "next/navigation";

interface Option {
  value: string | number;
  label: string;
}

interface FilterBoxProps {
  title: string;
  options: Option[];
  onSelect: (option: Option) => void;
  filterKey: string;
}

const FilterBox: React.FC<FilterBoxProps> = ({
  title,
  options,
  onSelect,
  filterKey,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilter = (option: Option) => {
    onSelect(option);
    setIsOpen(false);

    const params = new URLSearchParams(searchParams);
    params.set(filterKey, option.value.toString());

    // After filter change, reset page
    if (params.has("page")) {
      params.delete("page");
    }

    router.push(`?${params.toString()}`);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block text-left" ref={filterRef}>
      <div>
        <button
          type="button"
          className="flex gap-3 justify-center w-full rounded-md border border-borderGray shadow-sm px-4 py-3 bg-white hover:bg-gray-50 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-sm text-darkGrey">{title}</span>
          {title === "status" ? <StatusIcon /> : <FilterIcon />}
        </button>
      </div>

      {isOpen && (
        <div className="origin-top-right absolute mt-2 z-30 w-max rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
          <div
            className="py-1"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="options-menu"
          >
            {options.map((option) => (
              <button
                key={option.value}
                name={option.label}
                value={option.value}
                className="block px-4 py-2 text-sm text-gray-700 cursor-pointer hover:bg-primaryBlue/70 w-full hover:text-white"
                onClick={() => handleFilter(option)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBox;
