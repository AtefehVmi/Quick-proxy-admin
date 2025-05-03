"use client";
import { Button, Input, Modal, PasswordInput } from "@/components";
import editIcon from "/public/img/common/edit.svg";
import React, { useState } from "react";

const EditResidentialModal = ({ user }) => {
	const [isModalOpen, setIsModalOpen] = useState(false);

	const [username, setUsername] = useState(
		user?.residentials?.[0]?.username ?? ""
	);
	const [password, setPassword] = useState(
		user?.residentials?.[0]?.password ?? ""
	);

	const handleOpenSettingModal = () => {
		setIsModalOpen(true);
	};

	const handleCloseSettingModal = () => {
		setIsModalOpen(false);
	};

	const settingButtons = [
		<Button key={"cancel"} onClick={handleCloseSettingModal}>
			Cancel
		</Button>,
		<Button
			key={"continue"}
			className={"px-5 py-4"}
			variant={"primary"}
			onClick={handleCloseSettingModal}
		>
			Save changes
		</Button>,
	];
	return (
		<div>
			<Button
				icon={editIcon}
				variant={"text"}
				onClick={() => setIsModalOpen(true)}
			>
				Change
			</Button>
			<Modal
				buttons={settingButtons}
				className={`bg-white rounded-2xl`}
				isOpen={isModalOpen}
				handleClose={handleCloseSettingModal}
				title={"Residental Settings"}
			>
				<div className="p-8 gap-8 flex-col w-full flex border-b">
					<Input label={"Username"} className={`w-full`} value={username} />
					<PasswordInput label={"Password"} value={password} />
				</div>
			</Modal>
		</div>
	);
};

export default EditResidentialModal;
