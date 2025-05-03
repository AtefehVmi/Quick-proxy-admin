import React from "react";
import increaseIcon from "public/icons/increase.svg";
import decreaseIcon from "public/icons/downtrend.svg";
import Image from "next/image";

const ChangeChip = ({ change }) => {
	if (!change) {
		return <></>;
	}
	if (change > 0) {
		return (
			<div className="flex items-center gap-2 text-sm font-light bg-green-500/30 rounded-full p-2">
				<Image src={increaseIcon} width={16} height={16} />
				{change.toFixed(0)}%
			</div>
		);
	}
	return (
		<div className="flex items-center gap-2 text-sm font-light bg-red-500/30 rounded-full p-2">
			<Image src={decreaseIcon} width={16} height={16} />
			{change.toFixed(0)}%
		</div>
	);
};

export default ChangeChip;
