"use client";
import React, { useState } from "react";
import AddIcon from "public/img/common/add.svg";
import { Modal } from "@/components";
import Button from "@/components/Button";

const AddGBButton = () => {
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
    <>
      <Button
        onClick={handleOpenModal}
        variant={"text"}
        className={`!p-1.5 rounded-lg bg-primaryBlue h-fit`}
      >
        <AddIcon className={"text-white"} />
      </Button>
      <Modal
        buttons={buttons}
        className={`bg-white rounded-2xl`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={"Add to Current GB"}
      >
        <label htmlFor="amount" className="mt-8 text-sm mx-8 mb-2.5">
          Amount (GB)
        </label>
        <div className="flex items-center rounded-10 border border-borderGray mx-8">
          <button className="px-4" onClick={handleDecreaseCount}>
            -
          </button>
          <input
            id="amount"
            className="w-full py-4 outline-none text-center"
            value={count}
            placeholder="10"
            readOnly
          />
          <button onClick={handleIncreaseCount} className="px-4">
            +
          </button>
        </div>
      </Modal>
    </>
  );
};

export default AddGBButton;
