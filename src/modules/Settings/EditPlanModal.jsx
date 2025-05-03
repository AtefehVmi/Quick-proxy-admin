"use client";
import React, { useState } from "react";
import { Modal, ToggleButton, Button, Input } from "@/components";
import editIcon from "/public/img/common/blue-edit.svg";
import updateIcon from "/public/img/common/update.svg"; // Import success icon
import Image from "next/image";
import useFetch from "@/hooks/useFetch";
import { updateProduct } from "@/services/Api";
import { useRouter } from "next/navigation";

function EditPlanModal({ proxy }) {
  const [plans, setPlans] = useState(proxy.plans);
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

  const handleChangeStatus = (index) => {
    const updatedPlans = [...plans];
    updatedPlans[index].enabled = !updatedPlans[index].enabled;
    setPlans(updatedPlans);
  };

  const handleChange = (e) => {
    const updatedPlans = [...plans];
    updatedPlans[e.target.name].ppu = e.target.value;
    setPlans(updatedPlans);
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
    <Button key={"cancel"} onClick={handleCloseModal}>
      Cancel
    </Button>,
    <Button
      key={"continue"}
      className={"px-4 py-3"}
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
        className="flex gap-2 items-center text-primaryBlue text-base hover:scale-95"
      >
        <Image alt="" src={editIcon} />
        <p>Edit</p>
      </button>
      <Modal
        buttons={showSuccessMessage ? [] : initialButtons}
        className={`bg-white rounded-2xl w-[520px]`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={!showSuccessMessage ? proxy?.name : ""}
      >
        {showSuccessMessage ? (
          <div className="flex flex-col items-center">
            <Image src={updateIcon} alt="Success" />
            <p className="text-18 font-medium mt-5 mb-1.5">Update Complete</p>
            <p className="text-base">Prices has been updated on the website.</p>
            <button
              onClick={handleSuccss}
              className="text-primaryBlue p-8 text-base"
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
                    <Input
                      className="border min-w-[192px] rounded-md py-4 pl-4"
                      name={index}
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
}

export default EditPlanModal;
