"use client";
import { Modal } from "@/components";
import Button from "@/components/Button";
import useFetch from "@/hooks/useFetch";
import { updateUser } from "@/services/Api";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, ChangeEvent } from "react";

interface NoteModalProps {
  id: number | string;
  note: string;
  isOpen: boolean;
  handleClose: () => void;
}

const NoteModal: React.FC<NoteModalProps> = ({
  id,
  note,
  isOpen,
  handleClose,
}) => {
  const [userNote, setUserNote] = useState(note);

  const router = useRouter();

  const { loading, error, fetch } = useFetch(updateUser, false, {
    toastOnError: true,
  });

  useEffect(() => {
    setUserNote(note);
  }, [note]);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setUserNote(e.target.value);
  };

  const handleChangeNote = () => {
    fetch(id, { note: userNote }).then(() => {
      router.refresh();
      handleClose();
    });
  };

  const settingButtons = [
    <Button
      key={"continue"}
      className="px-5 py-4 font-normal"
      variant="primary"
      loading={loading}
      onClick={handleChangeNote}
    >
      Send Message
    </Button>,
  ];

  return (
    <Modal
      buttons={settingButtons}
      className="bg-black-2"
      isOpen={isOpen}
      handleClose={handleClose}
      title="User Note"
    >
      <div className="mx-10">
        <p className="mb-2.5 text-sm text-grey-700">Note</p>
        <textarea
          className="bg-black-border w-full p-2 placeholder:text-textGrey"
          rows={7}
          value={userNote}
          placeholder="No Note"
          onChange={handleChange}
        />
      </div>
    </Modal>
  );
};

export default NoteModal;
