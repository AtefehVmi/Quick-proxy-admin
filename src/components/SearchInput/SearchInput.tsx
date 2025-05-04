import SearchIcon from "public/icons/search.svg";

interface SearchInputProps {
  value?: string;
  type?: "text" | "search" | "email" | "password";
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  [key: string]: any;
  bg?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  type = "search",
  placeholder,
  onChange,
  className,
  bg,
  ...props
}) => {
  return (
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
        className={`max-w-[260px] py-2.5 px-8 pr-32 text-sm text-grey-700 font-normal focus:outline-none focus:ring-1 focus:ring-primary-400 ${className} ${
          bg ? bg : "bg-black-2"
        }`}
      />
      <div className="absolute inset-y-0 left-0 flex items-center px-3 pointer-events-none">
        <SearchIcon />
      </div>
    </div>
  );
};

export default SearchInput;
