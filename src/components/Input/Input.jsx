"use client";
const Input = ({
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
  ...props
}) => {
  const handleClickEnter = (e) => {
    if (onKeyDown) {
      if (e.key === "Enter") {
        onKeyDown(e);
      }
    }
  };

  const inputClassName = `outline-none relative bg-white border border-[#E1E1E1] py-4 pl-4 rounded-md ${
    error ? "outline-red-500" : ""
  }`;
  return (
    <div className="flex flex-col gap-2.5">
      {label && <label className="text-sm">{label}</label>}

      <input
        type={type}
        className={`${inputClassName} ${className ?? ""}`}
        placeholder={placeholder}
        value={value}
        onKeyDown={handleClickEnter}
        onChange={onChange}
        name={name}
        {...props}
      />
      {error && (
        <p className="absolute -bottom-5 text-red-500 text-xs">{error}</p>
      )}
    </div>
  );
};

export default Input;
