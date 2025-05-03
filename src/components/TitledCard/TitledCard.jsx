import React from "react";

const TitledCard = ({ title }) => {
	return (
		<div className="w-full h-full rounded-10 bg-white border grow">
			<div className="border-b border-b-borderGray flex items-center justify-between py-6 px-4">
				<h2 className="text-blackText font-medium">{title}</h2>
			</div>
		</div>
	);
};

export default TitledCard;
