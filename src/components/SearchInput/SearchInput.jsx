import searchIcon from "/public/img/common/search.svg";
import Image from "next/image";

function SearchInput({
  value,
  type,
  placeholder,
  onChange,
  className,
  ...props
}) {
  return (
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
        className={`w-full py-2.5 px-8 pr-32 text-sm text-darkGray font-normal border border-lightGray rounded-md focus:outline-none focus:ring-2 focus:ring-primaryBlue`}
      />
      <div className="absolute inset-y-0 left-0 flex items-center px-3 pointer-events-none">
        <Image src={searchIcon} alt="" width={16} height={16} />
      </div>
    </div>
  );
}

export default SearchInput;
