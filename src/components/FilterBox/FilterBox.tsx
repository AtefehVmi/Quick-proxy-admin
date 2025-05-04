import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import StatusIcon from "public/img/common/filter-icon.svg";
import FilterIcon from "public/icons/filter.svg";
import { useRouter, useSearchParams } from "next/navigation";

interface Option {
  value: any;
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

    const params = new URLSearchParams(searchParams.toString());
    params.set(filterKey, option.value.toString());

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
          className="flex cursor-pointer gap-3 justify-center w-full px-5 py-3.5 bg-black-2 focus:outline-1 focus:outline-primary-400"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-sm text-grey-700">{title}</span>
          {title.toLowerCase() === "status" ? <StatusIcon /> : <FilterIcon />}
        </button>
      </div>

      {isOpen && (
        <div className="origin-top-right absolute mt-2 z-30 w-max shadow-lg bg-black-3 ring-1 ring-black-border ring-opacity-5">
          <div
            className=""
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="options-menu"
          >
            {options.map((option) => (
              <button
                key={option.value}
                name={option.label}
                value={option.value}
                className="block text-left px-4 py-2 text-sm text-grey-700 cursor-pointer w-full hover:text-white hover:bg-black-2 border-b border-black-border"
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
