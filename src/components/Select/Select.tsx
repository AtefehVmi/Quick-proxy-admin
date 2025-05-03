"use client";
import React from "react";
import ReactSelect from "react-select";

type OptionType = {
  label: string;
  value: string;
};

interface SelectProps {
  name: string;
  label?: string;
  placeholder?: string;
  value: OptionType | null; // Value can be OptionType or null
  options: OptionType[];
  onChange: (selectedOption: OptionType | null) => void; // Expecting OptionType or null
  [key: string]: any; // To support additional props like styles
}

const Select = ({
  name,
  label,
  placeholder,
  value,
  options,
  onChange,
  ...props
}: SelectProps) => {
  const customStyles = {
    control: (provided: any, state: any) => ({
      ...provided,
      padding: "1px 12px",
      boxShadow: "none",
      border: "none",
      borderRadius: "0px",
      display: "flex",
      justifyContent: "space-between",
      fontSize: "14px",
      fontWeight: "400",
      lineHeight: "21px",
      textAlign: "left",
      backgroundColor: "#2B2B2B",
      color: "#ffffff",
    }),
    menu: (provided: any) => ({
      ...provided,
      backgroundColor: "#2B2B2B",
      borderRadius: "0px",
      padding: "0.5rem",
      fontSize: "14px",
      fontWeight: "400",
      lineHeight: "21px",
      textAlign: "left",
    }),
    option: (provided: any, state: any) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? state.isFocused
          ? "#E1E1E1"
          : "#E1E1E1"
        : state.isFocused
        ? "#E1E1E1"
        : "#2B2B2B",
      color: state.isSelected
        ? state.isFocused
          ? "#2079FF"
          : "#000"
        : state.isFocused
        ? "#2079FF"
        : "#FFFFFF",
      padding: "4px 13.5px",
      fontSize: "14px",
      fontWeight: "400",
      lineHeight: "21px",
      textAlign: "left",
      "&:hover": {
        backgroundColor: "#e1e1e1",
        color: "#000",
      },
    }),
    placeholder: (provided: any) => ({
      ...provided,
      color: "#707070",
    }),
    singleValue: (provided: any) => ({
      ...provided,
      color: "#fff",
    }),
  };

  return (
    <div className="flex flex-col gap-2.5">
      {label && (
        <label htmlFor={name} className="text-sm block pb-1.5">
          {label}
        </label>
      )}
      <ReactSelect
        name={name}
        styles={customStyles}
        components={{
          IndicatorSeparator: () => null,
        }}
        placeholder={placeholder}
        options={options}
        onChange={onChange}
        value={value}
        {...props}
      />
    </div>
  );
};

export default Select;
