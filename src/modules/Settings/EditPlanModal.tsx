"use client";
import React, { useState, ChangeEvent } from "react";
import { Modal, ToggleButton } from "@/components";
import EditIcon from "public/icons/pencil.svg";
import UpdateIcon from "public/icons/update.svg";
import Image from "next/image";
import useFetch from "@/hooks/useFetch";
import { updateProduct } from "@/services/Api";
import { useRouter } from "next/navigation";
import InputText from "@/components/InputText";
import Button from "@/components/Button";

type Plan = {
  name: string;
  ppu: string | number;
  active: boolean;
  enabled?: boolean;
};

type Proxy = {
  id: number | string;
  name: string;
  plans: Plan[];
};

type EditPlanModalProps = {
  proxy: Proxy;
};

const EditPlanModal: React.FC<EditPlanModalProps> = ({ proxy }) => {
  const [plans, setPlans] = useState<Plan[]>(proxy.plans);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const router = useRouter();

  const { data, loading, fetch } = useFetch(updateProduct, false, {
    toastOnError: true,
  });

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setShowSuccessMessage(false);
  };

  const handleChangeStatus = (index: number) => {
    const updatedPlans = [...plans];
    updatedPlans[index].enabled = !updatedPlans[index].enabled;
    setPlans(updatedPlans);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const updatedPlans = [...plans];
    const index = Number(e.target.name);
    if (!isNaN(index)) {
      updatedPlans[index].ppu = e.target.value;
      setPlans(updatedPlans);
    }
  };

  const handleSuccss = () => {
    router.refresh();
    handleCloseModal();
  };

  const handleConfirm = () => {
    fetch(proxy.id, { plans: plans }).then(() => {
      setShowSuccessMessage(true);
    });
  };

  const initialButtons = [
    <Button
      variant="text"
      className="font-normal"
      key={"cancel"}
      onClick={handleCloseModal}
    >
      Cancel
    </Button>,
    <Button
      key={"continue"}
      className={"px-4 py-3 font-normal"}
      variant={"primary"}
      onClick={handleConfirm}
    >
      Save
    </Button>,
  ];

  return (
    <div>
      <button
        onClick={handleOpenModal}
        className="flex gap-2 items-center text-primary-400 cursor-pointer text-base hover:scale-95"
      >
        <EditIcon />
        <p>Edit Prices</p>
      </button>
      <Modal
        buttons={showSuccessMessage ? [] : initialButtons}
        className={`bg-black-2 w-[520px]`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={!showSuccessMessage ? proxy?.name : ""}
      >
        {showSuccessMessage ? (
          <div className="flex flex-col items-center">
            <UpdateIcon />
            <p className="text-18 font-medium mt-5 mb-1.5">Update Complete</p>
            <p className="text-base text-grey-700">
              Prices has been updated on the website.
            </p>
            <button
              onClick={handleSuccss}
              className="text-primary-400 p-8 text-base"
            >
              Got it
            </button>
          </div>
        ) : (
          <>
            <div className="border">
              <div className="flex flex-col gap-9 pb-9">
                <p className="py-4 pl-4">
                  You can activate or deactivate each plan using the toggle
                  switch and set the price for each of them.
                </p>
                {plans.map((plan, index) => (
                  <div
                    className="flex justify-center items-center gap-8"
                    key={index}
                  >
                    <div className="flex flex-col">
                      <p className="text-textBlack">{plan.name}</p>
                      <p className="text-15 text-textGrey">
                        Price per Unit ($)
                      </p>
                    </div>
                    <InputText
                      className="border min-w-[192px] rounded-md py-4 pl-4"
                      name={String(index)}
                      value={plan?.ppu}
                      onChange={handleChange}
                    />
                    <div className="flex w-[1px] h-[52px] bg-borderGray"></div>
                    <ToggleButton
                      checked={plan.active}
                      onClick={() => handleChangeStatus(index)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};

export default EditPlanModal;
