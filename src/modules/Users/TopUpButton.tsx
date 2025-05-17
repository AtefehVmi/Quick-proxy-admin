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

interface TopUpButtonProps {
  id: string | number;
  onTopUpSuccess: (res: any) => void;
}

const paymentOptions = [
  { label: "Credit Card", value: "lemon" },
  { label: "Crypto Currency", value: "heleket" },
];

const TopUpButton = ({ id, onTopUpSuccess }: TopUpButtonProps) => {
  const { fetch: createOrder, loading } = useFetch(CreateOrder, false, {
    toastOnError: true,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [payment, setPayment] = useState("");

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleTopUp = async () => {
    try {
      const payload = {
        type: "balance",
        amount: Number(amount),
        provider: payment,
      };

      const res = await createOrder(payload);

      if (res?.url) {
        toast.success("Redirecting...");
        onTopUpSuccess(res);
        window.location.href = res.url;
      } else {
        toast.error("No redirect URL found.");
      }
    } catch (err) {
      console.log("Top-up error:", err);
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
      disabled={loading || !amount || !payment}
    >
      {loading ? (
        <>
          Top Up <Loader />
        </>
      ) : (
        "Top Up"
      )}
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
          <Autocomplete
            labelBg="bg-black-2"
            className="w-full"
            options={paymentOptions}
            value={payment}
            onChange={({ value }) => setPayment(value)}
            label="Payment Method"
            placeholder="Select payment method"
          />
        </div>
      </Modal>
    </div>
  );
};

export default TopUpButton;
