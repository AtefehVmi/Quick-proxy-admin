"use client";
import CreatableReactSelect from "react-select/creatable";

const CreatableSelect = ({
	name,
	label,
	placeholder,
	value,
	options,
	onChange,
	...props
}) => {
	const customStyles = {
		control: (provided, state) => ({
			...provided,
			padding: "1px 13.5px 1px 13.5px",
			border: state.menuIsOpen ? "1px solid #07AB5C" : "1px solid #E1E1E1",
			boxShadow: "none",
			borderRadius: "6px",
			"&:hover": {
				border: "1px solid #E1E1E1",
			},
			display: "flex",
			justifyContent: "space-between",
			gap: "53px",
			fontSize: "14px",
			fontWeight: "400",
			lineHeight: "21px",
			textAlign: "left",
		}),
		menu: (provided) => ({
			...provided,
			borderRadius: "0.5rem",
			padding: "0.5rem",
			fontSize: "14px",
			fontWeight: "400",
			lineHeight: "21px",
			textAlign: "left",
		}),
		option: (provided, state) => ({
			...provided,
			backgroundColor: state.isSelected
				? state.isFocused
					? "#F2F8FF"
					: "#F2F8FF"
				: state.isFocused
				? "#F2F8FF"
				: "#FFFFFF",
			color: state.isSelected
				? state.isFocused
					? "#2079FF"
					: "black"
				: state.isFocused
				? "#2079FF"
				: "#070707",
			padding: "4px 13.5px",
			fontSize: "14px",
			fontWeight: "400",
			lineHeight: "21px",
			textAlign: "left",
			"&:hover": {
				backgroundColor: "#F2F8FF",
			},
		}),
		placeholder: (provided) => ({
			...provided,
			color: "#707070",
		}),
		singleValue: (provided) => ({
			...provided,
			color: "#070707",
		}),
	};

	const handleKeyDown = (event) => {
		if (event.key === "Enter" && event.target.value) {
			onChange({ value: event.target.value, label: event.target.value });
		}
	};

	return (
		<div className="flex flex-col gap-2.5">
			{label && (
				<label htmlFor={name} className="text-sm block pb-1.5">
					{label}
				</label>
			)}
			<CreatableReactSelect
				name={name}
				styles={customStyles}
				components={{
					IndicatorSeparator: () => null,
				}}
				placeholder={placeholder}
				options={options}
				onChange={onChange}
				value={value}
				onKeyDown={handleKeyDown}
				{...props}
			/>
		</div>
	);
};

export default CreatableSelect;
