"use client";

import { useState } from "react";
import { Modal } from "@/components";
import useFetch from "@/hooks/useFetch";

import AddIcon from "public/img/common/add.svg";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import Autocomplete from "@/components/Autocomplete";
import Loader from "@/components/Loader";
import { toast } from "react-toastify";
import { CreateOrder } from "@/services/customApi";
import { supabase } from "@/services/supabaseClient";

interface TopUpButtonProps {
  id: string | number;
  onTopUpSuccess: (res: any) => void;
}

const TopUpButton = ({ id, onTopUpSuccess }: TopUpButtonProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [amount, setAmount] = useState("");

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleTopUp = async () => {
    try {
      const newBalance = Number(amount);

      const { data, error } = await supabase
        .from("accounts")
        .insert({
          balance: newBalance,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", id);

      if (error) throw error;

      toast.success("Balance updated successfully");
      onTopUpSuccess(data);
      setIsModalOpen(false);
    } catch (err) {
      console.error("Top-up error:", err);
      toast.error("Failed to update balance");
    }
  };

  const buttons = [
    <Button
      key="cancel"
      variant="text"
      className="font-normal"
      onClick={handleCloseModal}
    >
      Cancel
    </Button>,
    <Button
      key="continue"
      className="px-5 py-4 font-normal"
      variant="primary"
      onClick={handleTopUp}
      disabled={!amount}
    >
      Top Up
    </Button>,
  ];

  return (
    <div>
      <Button
        onClick={handleOpenModal}
        variant="primary"
        className="!p-2.5 flex bg-black-2 text-white"
      >
        <AddIcon className="text-primaryBlue" />
      </Button>
      <Modal
        buttons={buttons}
        className="bg-black-2"
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title="Change Balance"
      >
        <div className="p-8 text-base text-grey-700 gap-6 flex-col w-full flex border-b border-black-border">
          You are changing the user's balance. The number you enter will be used
          to create a top-up order.
          <InputText
            label="Amount ($)"
            className="w-full"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            labelBg="bg-black-2"
          />
        </div>
      </Modal>
    </div>
  );
};

export default TopUpButton;
