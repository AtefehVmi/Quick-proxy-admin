"use client";

import React, { useState } from "react";
import EditIcon from "public/icons/pencil.svg";
import NoteModal from "./NoteModal";
import Button from "@/components/Button";

type User = {
  id: number | string;
  note?: string | null;
};

type UserNoteProps = {
  user: User;
};

const UserNote: React.FC<UserNoteProps> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleOpen = () => {
    setIsEditing(true);
  };

  const handleClose = () => {
    setIsEditing(false);
  };

  return (
    <div className="py-4 relative *:px-4 max-w-full h-full bg-black-2">
      <NoteModal
        id={user.id}
        note={user.note ?? ""}
        isOpen={isEditing}
        handleClose={handleClose}
      />
      <div className="flex justify-between border-b border-black-border">
        <p className="text-grey-600">Note: </p>
        <Button
          variant="text"
          Icon={EditIcon}
          className={"py-0 text-primary-400"}
          onClick={handleOpen}
        >
          Edit
        </Button>
      </div>
      <p className="text-grey-400 pt-4">{user.note ?? "No notes yet..."}</p>
    </div>
  );
};

export default UserNote;
