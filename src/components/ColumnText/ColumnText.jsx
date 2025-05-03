import Image from "next/image";

const ColumnText = ({
	value,
	className,
	icon,
	isDateFormat,
	isStatusText,
	isLink,
	showCopy,
}) => {
	const date = () => {
		if (!value) {
			return "-";
		}
		const date = new Date(value);
		const year = date.getFullYear();
		const month = date.toLocaleString("default", { month: "short" });
		const day = date.getDate().toString();
		const hours = date.getHours().toString().padStart(2, "0");
		const minutes = date.getMinutes().toString().padStart(2, "0");

		return `${month} ${day}, ${year} - ${hours}:${minutes}`;
	};

	const status = () => {
		if (isStatusText) {
			if (["active", "completed"].includes(value?.toLowerCase())) {
				return "text-succesGreen";
			} else if (
				value?.toLowerCase() === "failed" ||
				value?.toLowerCase() === "inactive"
			) {
				return "text-error";
			} else if (["rejected"].includes(value?.toLowerCase())) {
				return "text-primaryOrange";
			} else if (value?.toLowerCase() === "pending") {
				return "text-pending";
			} else {
				return "";
			}
		}
	};
	const copyText = () => {
		navigator.clipboard.writeText(value);
	};

	return (
		<div
			className={`flex items-center justify-center gap-2.5 ${
				isStatusText ? status() : ""
			}`}
		>
			<div
				className={`relative flex gap-2 text-base font-normal max-w-[100px] md:max-w-[350px] text-ellipsis overflow-hidden text-nowrap ${
					className ?? ""
				}`}
			>
				{icon && <Image width={20} height={20} alt="" src={icon} />}
				{value && showCopy && (
					<span className="cursor-pointer" onClick={copyText}>
						<Image
							alt=""
							src={copyIcon}
							width={15}
							className="inline-block mr-1 active:scale-90"
						/>
					</span>
				)}
				{isDateFormat ? date() : value ?? "-"}
			</div>
		</div>
	);
};

export default ColumnText;
