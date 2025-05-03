"use client";
import editIcon from "/public/img/common/blue-edit.svg";
import React, { useState } from "react";
import { Button } from "@/components";
import NoteModal from "./NoteModal";

const UserNote = ({ user }) => {
	const [isEditing, setIsEditing] = useState(false);

	const handleOpen = () => {
		setIsEditing(true);
	};

	const handleClose = () => {
		setIsEditing(false);
	};

	return (
		<div className="py-4 relative *:px-4 max-w-full h-full bg-white rounded-10 border-lightGray border">
			<NoteModal
				id={user.id}
				note={user.note}
				isOpen={isEditing}
				handleClose={handleClose}
			/>
			<div className="flex justify-between border-b border-borderGray">
				<p className="font-medium">Note: </p>
				<Button
					icon={editIcon}
					className={"py-0 text-primaryBlue"}
					onClick={handleOpen}
				>
					Edit
				</Button>
			</div>
			<p className="text-darkGrey pt-4">{user.note ?? "No notes yet..."}</p>
		</div>
	);
};

export default UserNote;
