"use client";
import { useState } from "react";
import { Modal } from "@/components";
import useFetch from "@/hooks/useFetch";
import { updateUser } from "@/services/Api";

import AddIcon from "public/img/common/add.svg";
import Button from "@/components/Button";
import InputText from "@/components/InputText";

interface TopUpButtonProps {
  id: string;
  onTopUpSuccess: (res: any) => void;
}

const TopUpButton = ({ id, onTopUpSuccess }: TopUpButtonProps) => {
  const { data, loading, error, fetch } = useFetch(updateUser, false);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [amount, setAmount] = useState<string>("");

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleChangeAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
  };

  const handleTopUp = () => {
    fetch(id, { balance: amount })
      .then((res) => {
        onTopUpSuccess(res);
        handleCloseModal();
      })
      .catch((err) => console.log(err));
  };

  const buttons = [
    <Button key={"cancel"} onClick={handleCloseModal}>
      Cancel
    </Button>,
    <Button
      key={"continue"}
      className={"px-5 py-4"}
      variant={"primary"}
      onClick={handleTopUp}
    >
      Top Up
    </Button>,
  ];

  return (
    <div>
      <Button
        onClick={handleOpenModal}
        variant={"primary"}
        className={`!p-2.5 flex bg-black-2 text-white`}
      >
        <AddIcon className={"text-primaryBlue"} />
      </Button>
      <Modal
        buttons={buttons}
        className={`bg-white rounded-2xl`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={"Change Balance"}
      >
        <div className="p-8 text-base gap-6 flex-col w-full flex border-b">
          You are changing the user's balance, the number you enter here will be
          their new balance.
          <InputText
            label={"Amount ($)"}
            className={`w-full`}
            value={amount}
            onChange={handleChangeAmount}
          />
        </div>
      </Modal>
    </div>
  );
};

export default TopUpButton;
