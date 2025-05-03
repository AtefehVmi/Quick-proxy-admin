"use client";
import { useState } from "react";
import { Modal, Input } from "@/components";
import EditIcon from "public/img/common/blue-edit.svg";
import Button from "@/components/Button";

function EditAmountModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [count, setCount] = useState(1);

  const handleIncreaseCount = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecreaseCount = () => {
    setCount((prev) => (prev > 1 ? prev - 1 : 1));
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
        className="flex gap-2 items-center text-primaryBlue text-base cursor-pointer"
      >
        <EditIcon />
        <p>Edit</p>
      </div>

      <Modal
        buttons={buttons}
        className="bg-white rounded-2xl"
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title="Add to current amount (GB)"
      >
        <label htmlFor="amount" className="mt-8 text-sm mx-8 mb-2.5 block">
          Amount (GB)
        </label>

        <div className="flex items-center rounded-10 border border-borderGray mx-8">
          <span className="px-4 cursor-pointer" onClick={handleDecreaseCount}>
            -
          </span>
          <input
            id="amount"
            type="number"
            className="w-full py-4 outline-none text-center"
            value={count}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (value >= 1) setCount(value);
            }}
            placeholder="10"
            min="1"
          />
          <span className="px-4 cursor-pointer" onClick={handleIncreaseCount}>
            +
          </span>
        </div>
      </Modal>
    </div>
  );
}

export default EditAmountModal;
