"use client";
import React, { useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import WhiteDeleteIcon from "public/img/common/white-delete.svg";
import { Modal } from "@/components";

interface DeleteUserButtonProps {
  selectedRowIds: string[];
  handleDeleteSelected: () => void;
}

const DeleteUserButton = ({
  selectedRowIds,
  handleDeleteSelected,
}: DeleteUserButtonProps) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleConfirmDelete = () => {
    handleDeleteSelected();
    handleCloseModal();
  };

  const buttons = [
    <Button key={"cancel"} onClick={handleCloseModal}>
      Cancel
    </Button>,
    <Button
      key={"delete"}
      className={"px-5 py-4 bg-error text-white"}
      onClick={handleConfirmDelete}
    >
      Delete
    </Button>,
  ];

  return (
    <>
      <WhiteDeleteIcon />
      <Modal
        buttons={buttons}
        className={`bg-white rounded-2xl`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={"Delete Users"}
      >
        <div className="px-8 py-5 gap-6 flex-col w-full flex">
          Are you sure you want to delete {selectedRowIds.length} users?
        </div>
      </Modal>
    </>
  );
};

export default DeleteUserButton;
