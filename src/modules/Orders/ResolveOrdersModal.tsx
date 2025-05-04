"use client";
import React, { useState } from "react";
import { Modal } from "@/components";
import Image from "next/image";
import InfoIcon from "public/img/common/info.svg";
import Button from "@/components/Button";

type ResolveOrdersModalProps = {
  title: string;
};

function ResolveOrdersModal({ title }: ResolveOrdersModalProps) {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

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
      key={"accept"}
      className={"px-4 py-3"}
      variant={"primary"}
      onClick={handleCloseModal}
    >
      Resolve {title}
    </Button>,
  ];

  return (
    <div>
      <div
        onClick={handleOpenModal}
        className="text-labelOrange text-sm bg-labelOrange/10 rounded-full px-3 py-2 flex gap-1 cursor-pointer"
      >
        <InfoIcon />
        Resolve Now
      </div>
      <Modal
        buttons={buttons}
        className="bg-black-2"
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={`Are you sure you want to resolve order “5483957822”? `}
      >
        <div className="px-8 py-5 gap-6 flex-col w-full flex">
          This order is under paid. After the confirmation this action will
          become unrecoverable.
        </div>
      </Modal>
    </div>
  );
}

export default ResolveOrdersModal;
