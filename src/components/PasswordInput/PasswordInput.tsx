import { useState, ChangeEvent, KeyboardEvent } from "react";

import ViewIcon from "public/img/common/view.svg";
import HiddenIcon from "public/img/common/hidden.svg";
import cn from "@/utils/cn";

interface PasswordInputProps {
  label?: string;
  className?: string;
  name?: string;
  placeholder?: string;
  value: string;
  variant?: string;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: string;
  tooltip?: string;
  [key: string]: any;
  labelBg?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  className,
  name,
  placeholder,
  value,
  variant,
  onKeyDown,
  onChange,
  type,
  error,
  tooltip,
  labelBg,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleClickEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (onKeyDown) {
      if (e.key === "Enter") {
        onKeyDown(e);
      }
    }
  };

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div className="flex flex-col relative">
      {label && (
        <label
          className={cn(
            "pb-2 text-sm text-black",
            labelBg ? labelBg : "bg-black-3"
          )}
        >
          {label}
        </label>
      )}
      <div
        className={`${
          className ?? ""
        } py-4 px-3 bg-white flex justify-between text-sm rounded-md border border-[#E1E1E1]${
          error ? " border-red-500" : ""
        }`}
      >
        <input
          placeholder={placeholder}
          value={value}
          type={showPassword ? "text" : "password"}
          onKeyDown={handleClickEnter}
          onChange={handleChangeInput}
          name={name}
          className="bg-inherit focus:outline-none focus:bg-inherit w-full grow"
          {...props}
        />
        <button className="" onClick={toggleShowPassword} type="button">
          {showPassword ? <HiddenIcon /> : <ViewIcon />}
        </button>
      </div>

      {error && (
        <p className="absolute -bottom-5 text-red-500 text-sm">{error}</p>
      )}
    </div>
  );
};

export default PasswordInput;
