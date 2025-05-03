"use client";
import { useState } from "react";
import { Button, Modal, Input } from "@/components";
import Image from "next/image";
import addIcon from "/public/img/common/add.svg";
import editIcon from "/public/img/common/blue-edit.svg";

function EditAmountModal() {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [count, setCount] = useState(1);

	const handleIncreaseCount = () => {
		setCount((prev) => ++prev);
	};
	const handleDecreaseCount = () => {
		if (count === 0) {
			return;
		}
		setCount((prev) => --prev);
	};

	const handleOpenModal = () => {
		setIsModalOpen(true);
	};
	const handleCloseModal = () => {
		setIsModalOpen(false);
	};

	const buttons = [
		<Button key={"cancel"} onClick={handleCloseModal}>
			Cancel
		</Button>,
		<Button
			key={"continue"}
			className={"px-5 py-4"}
			variant={"primary"}
			onClick={handleCloseModal}
		>
			Save Changes
		</Button>,
	];
	return (
		<div>
			<div
				onClick={handleOpenModal}
				className="flex gap-2 items-center text-primaryBlue text-base"
			>
				<Image alt="" src={editIcon} />
				<p> Edit</p>
			</div>
			<Modal
				buttons={buttons}
				className={`bg-white rounded-2xl`}
				isOpen={isModalOpen}
				handleClose={handleCloseModal}
				title={"Add to current amount(GB)"}
			>
				<p for="amount" className="mt-8 text-sm mx-8 mb-2.5">
					Amonunt(GB)
				</p>
				<div className="flex items-center rounded-10 border border-borderGray mx-8">
					<span className="px-4" onClick={handleDecreaseCount}>
						-
					</span>
					<input
						className="w-full py-4 outline-none text-center"
						value={count}
						placeholder="10"
					/>
					<span onClick={handleIncreaseCount} className="px-4">
						+
					</span>
				</div>
			</Modal>
		</div>
	);
}

export default EditAmountModal;
