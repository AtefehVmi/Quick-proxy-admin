"use client";
import React, { useEffect, useState } from "react";
import walletIcon from "/public/img/common/wallet.svg";
import Image from "next/image";

import TopUpButton from "./TopUpButton";
const UserWallet = ({ user }) => {
	const [userDetails, setUserDetails] = useState(user);

	useEffect(() => {
		setUserDetails(user);
	}, [user]);

	const handleTopUpSuccess = (updatedUser) => {
		setUserDetails((prevState) => ({
			...prevState,
			balance: updatedUser.balance,
		}));
	};
	const formatAmount = (amount) => {
		if (amount === undefined || amount === null) return "-";
		const formattedAmount = parseFloat(amount);
		return formattedAmount === 0
			? "-"
			: `$${formattedAmount.toFixed(2)?.toLocaleString()}`;
	};

	return (
		<div className="p-4 h-full bg-primaryBlue text-white rounded-lg border-lightGray border flex flex-col gap-4">
			<div className="gap-4 flex-col items-center grow">
				<div className="flex items-center gap-4">
					<div className="p-2 rounded-lg bg-white">
						<Image src={walletIcon} alt="" width={48} height={48} />
					</div>
					<div className="">
						<p className="font-medium text-lg">${userDetails?.total_spent}</p>
						<p className="text-sm">Total Spent</p>
					</div>
				</div>
			</div>
			<div className="flex justify-between gap-2">
				<div>
					<p className="text-28 font-medium mb-1">
						{formatAmount(userDetails?.balance)}
					</p>
					<p className="text-sm">Current Balance</p>
				</div>
				<TopUpButton id={userDetails.id} onTopUpSuccess={handleTopUpSuccess} />
			</div>
		</div>
	);
};

export default UserWallet;
