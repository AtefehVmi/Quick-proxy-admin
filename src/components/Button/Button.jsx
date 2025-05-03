"use client";

import Image from "next/image";

const Button = ({
	fullWidth,
	backgroundColor,
	background,
	loading,
	icon,
	type,
	onClick,
	className,
	disabled,
	children,
	style,
	variant,
	...props
}) => {
	var baseStyle = "flex align-middle gap-2.5 items-center";
	var variantStyle = `rounded-md py-3 px-5.5`;
	switch (variant) {
		case "primary":
			variantStyle = `${variantStyle} ${
				disabled ? "bg-[#CCCCCC] text-[#838383]" : "bg-primaryBlue text-white"
			} `;
			break;
		case "secondary":
			variantStyle = `${variantStyle} bg-white rounded-md border border-primaryBlue text-primaryBlue hover:bg-primaryBlue/5`;
			break;
		case "filled":
			variantStyle = `rounded-md px-5 py-4 bg-primaryBlack text-white`;
			break;
		case "text":
			variantStyle = "text-textGreen text-15 font-medium";
			break;
	}
	return (
		<button
			onClick={onClick}
			type={type}
			disabled={disabled || loading}
			className={`${baseStyle} ${variantStyle} justify-center text-center disabled:opacity-60 disabled:text-darkGrey disabled:border-darkGrey ${
				className ?? ""
			}`}
			{...props}
			style={style}
		>
			{icon && <Image alt="" src={icon} />}
			{children}
		</button>
	);
};

export default Button;
