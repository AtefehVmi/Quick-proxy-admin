"use client";
import React, { useState } from "react";
import AddIcon from "public/img/common/add.svg";
import { Modal } from "@/components";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import useFetch from "@/hooks/useFetch";
import { TopupBandwidth } from "@/services/customApi";
import { toast } from "react-toastify";

const AddGBButton = ({ userId }: { userId: string }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [count, setCount] = useState(1);

  const { fetch: bandwidthFetch } = useFetch(TopupBandwidth, false, {
    toastOnError: true,
  });

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleAddGb = async () => {
    try {
      const payload = {
        quantity: count,
        user_id: userId!,
      };

      await bandwidthFetch(payload);
      toast.success("Successfully created!");
    } catch (error) {
      console.log("failed", error);
    }
  };

  const buttons = [
    <Button key={"cancel"} variant="text" onClick={handleCloseModal}>
      Cancel
    </Button>,
    <Button
      key={"continue"}
      className={"px-5 py-4"}
      variant={"primary"}
      onClick={handleAddGb}
    >
      Top Up
    </Button>,
  ];

  return (
    <>
      <Button variant="primary" onClick={handleOpenModal} className={`p-1`}>
        <AddIcon />
      </Button>
      <Modal
        buttons={buttons}
        className={`bg-black-2`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={"Top up GB"}
      >
        <div className="px-5">
          <p className="text-sm text-grey-700 mt-6 mb-12">
            You are topping up this users account. This action will become
            unchangeable.
          </p>
          <InputText
            labelBg="bg-black-2"
            label="Amount (GB)"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            type="number"
          />
        </div>
      </Modal>
    </>
  );
};

export default AddGBButton;
