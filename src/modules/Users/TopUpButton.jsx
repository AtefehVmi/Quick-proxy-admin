"use client";
import { useState } from "react";
import { Button, Modal, Input } from "@/components";
import Image from "next/image";
import useFetch from "@/hooks/useFetch";
import { updateUser } from "@/services/Api";

import AddIcon from "/public/img/common/add.svg?comp";

const TopUpButton = ({ id, onTopUpSuccess }) => {
	const { data, loading, error, fetch } = useFetch(updateUser, false);

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [amount, setAmount] = useState("");
	const handleOpenModal = () => {
		setIsModalOpen(true);
	};
	const handleCloseModal = () => {
		setIsModalOpen(false);
	};
	const handleChangeAmount = (e) => {
		setAmount(e.target.value);
	};

	const handleTopUp = () => {
		fetch(id, { balance: amount })
			.then((res) => {
				onTopUpSuccess(res);
				handleCloseModal();
			})
			.catch((err) => console.log(err));
	};

	const buttons = [
		<Button key={"cancel"} onClick={handleCloseModal}>
			Cancel
		</Button>,
		<Button
			key={"continue"}
			className={"px-5 py-4"}
			variant={"primary"}
			onClick={handleTopUp}
		>
			Top Up
		</Button>,
	];
	return (
		<div>
			<Button
				onClick={handleOpenModal}
				variant={"primary"}
				className={`!p-2.5 flex bg-white !rounded-lg`}
			>
				<AddIcon className={"text-primaryBlue"} />
			</Button>
			<Modal
				buttons={buttons}
				className={`bg-white rounded-2xl`}
				isOpen={isModalOpen}
				handleClose={handleCloseModal}
				title={"Change Balance"}
			>
				<div className="p-8 text-base gap-6 flex-col w-full flex border-b">
					You are changing the users balance, the number you enter here will be
					their new balance.
					<Input
						label={"Amount ($)"}
						className={`w-full`}
						value={amount}
						onChange={handleChangeAmount}
					/>
				</div>
			</Modal>
		</div>
	);
};

export default TopUpButton;
