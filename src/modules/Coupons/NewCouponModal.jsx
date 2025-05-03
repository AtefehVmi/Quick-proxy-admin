"use client";
import React, { useState } from "react";
import { Button, Modal, Input, Select } from "@/components";
import plusIcon from "public/img/common/add.svg";
import { createCoupons } from "@/services/Api";

function NewCouponModal() {
  const initialFormValue = {
    code: "",
    discount_type: null,
    product: null,
    max_uses_per_user: "",
    max_global_uses: "",
    valid_to: null,
    discount: "",
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const [formData, setFormData] = useState(initialFormValue);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  const typeOptions = [
    { value: "percent", label: "Percentage" },
    { value: "fixed", label: "Fixed" },
  ];

  const productOptions = [
    { value: "", label: "All" },
    { value: 2, label: "Sneaker Proxies" },
    { value: 4, label: "Static Residential" },
    { value: 3, label: "Static Datacenter" },
    { value: 7, label: "Rotating Mobile" },
    { value: 8, label: "Rotating Datacenter" },
    { value: 5, label: "LTE Mobile" },
    { value: 9, label: "Residential" },
  ];

  const handleSubmit = () => {
    let isError = false;

    Object.keys(formData).forEach((key) => {
      if (key === "max_uses_per_user" || key === "max_global_uses") return;
      if (!formData[key]) {
        isError = true;
      }
    });

    if (isError) return;

    createCoupons({
      code: formData.code,
      discount_type: formData.discount_type?.value ?? "",
      product: formData.product?.value ?? "",
      valid_to: formData.valid_to,
      valid_from: new Date(),
      discount: formData.discount,
      max_uses_per_user: formData.max_uses_per_user || -1,
      max_global_uses: formData.max_global_uses || -1,
    }).then(() => {
      setFormData(initialFormValue);
    });
  };

  const buttons = [
    <Button key={"cancel"} type="reset" onClick={handleCloseModal}>
      Cancel
    </Button>,
    <Button
      key={"accept"}
      className={"px-4 py-3"}
      variant={"primary"}
      type={"submit"}
      onClick={handleSubmit}
    >
      Create
    </Button>,
  ];

  return (
    <div>
      <Button
        onClick={handleOpenModal}
        className={`px-4 py-3`}
        icon={plusIcon}
        variant={"primary"}
      >
        Create new coupon{" "}
      </Button>
      <Modal
        buttons={buttons}
        className={`bg-white rounded-2xl`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={"Create Coupon "}
      >
        <div className="flex flex-col gap-5 p-6 border-y">
          <div>
            <Input
              label={"Name"}
              placeholder={"Enter"}
              value={formData.code}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  code: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full lg:w-1/2">
              <Select
                label={"Type"}
                options={typeOptions}
                onChange={(v) => {
                  setFormData((prev) => ({
                    ...prev,
                    discount_type: v,
                  }));
                }}
              />
            </div>
            <div className="w-full lg:w-1/2">
              <Input
                label={"Amount"}
                placeholder={"Enter"}
                value={formData.discount}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    discount: e.target.value,
                  }));
                }}
              />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full lg:w-1/2">
              <Select
                label={"Products"}
                options={productOptions}
                onChange={(v) => {
                  setFormData((prev) => ({
                    ...prev,
                    product: v,
                  }));
                }}
              />
            </div>
            <div className="w-full lg:w-1/2">
              <Input
                label={"Expiration date (Optional)"}
                type={"date"}
                value={formData.valid_to}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    valid_to: e.target.value,
                  }));
                }}
              />
            </div>
          </div>
          <div>
            <label className="inline-flex items-center space-x-2">
              <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-primaryBlue"
                checked={isChecked}
                onChange={handleCheckboxChange}
              />
              <span className="text-textGrey">Add usage limitation</span>
            </label>
          </div>
          {isChecked && (
            <div className="mt-4 flex flex-col gap-5">
              <div className="flex flex-col lg:flex-row gap-10">
                <div className="w-full lg:w-1/2">
                  <Input
                    label={"Per user limit"}
                    value={formData.max_uses_per_user}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        max_uses_per_user: e.target.value,
                      }));
                    }}
                  />
                </div>
                <div className="w-full lg:w-1/2">
                  <Input
                    label={"Max uses"}
                    value={formData.max_global_uses}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        max_global_uses: e.target.value,
                      }));
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}

export default NewCouponModal;
