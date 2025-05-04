import React, { useState, ChangeEvent } from "react";
import { Modal } from "@/components";
import plusIcon from "public/img/common/add.svg";
import { createCoupons } from "@/services/Api";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import Autocomplete, { Option } from "@/components/Autocomplete";

type CouponFormType = {
  code: string;
  discount_type: string | null;
  product: number | null;
  max_uses_per_user: string;
  max_global_uses: string;
  valid_to: string | null;
  discount: string;
};

function NewCouponModal() {
  const initialFormValue: CouponFormType = {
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
  const [formData, setFormData] = useState<CouponFormType>(initialFormValue);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleCheckboxChange = () => {
    setIsChecked((prev) => !prev);
  };

  const typeOptions: Option<string, string>[] = [
    { value: "percent", label: "Percentage" },
    { value: "fixed", label: "Fixed" },
  ];

  const productOptions: Option<number, string>[] = [
    { value: 0, label: "All" },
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
      if (!formData[key as keyof CouponFormType]) {
        isError = true;
      }
    });

    if (isError) return;

    createCoupons({
      code: formData.code,
      discount_type: formData.discount_type ?? "",
      product: formData.product ?? "",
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
    <Button
      key="cancel"
      type="reset"
      variant="text"
      onClick={handleCloseModal}
      className="font-normal"
    >
      Cancel
    </Button>,
    <Button
      key="accept"
      className="px-4 py-3 font-normal"
      variant="primary"
      type="submit"
      onClick={handleSubmit}
    >
      Create
    </Button>,
  ];

  return (
    <div>
      <Button
        onClick={handleOpenModal}
        className="px-4 py-3 font-normal"
        Icon={plusIcon}
        variant="primary"
      >
        Create new coupon{" "}
      </Button>
      <Modal
        buttons={buttons}
        className="bg-black-2"
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title="Create Coupon "
      >
        <div className="flex flex-col gap-5 p-6 border-y border-black-border">
          <div>
            <InputText
              labelBg="bg-black-2"
              label="Name"
              placeholder="Enter"
              value={formData.code}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setFormData((prev) => ({
                  ...prev,
                  code: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full lg:w-1/2">
              <Autocomplete
                labelBg="bg-black-2"
                label="Type"
                options={typeOptions}
                value={formData.discount_type}
                onChange={(v) => {
                  setFormData((prev) => ({
                    ...prev,
                    discount_type: v ? v.value : null,
                  }));
                }}
              />
            </div>
            <div className="w-full lg:w-1/2">
              <InputText
                labelBg="bg-black-2"
                label="Amount"
                placeholder="Enter"
                value={formData.discount}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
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
              <Autocomplete
                labelBg="bg-black-2"
                label="Product"
                options={productOptions}
                value={formData.product}
                onChange={(v) => {
                  setFormData((prev) => ({
                    ...prev,
                    product: v ? v.value : null,
                  }));
                }}
              />
            </div>
            <div className="w-full lg:w-1/2">
              <InputText
                labelBg="bg-black-2"
                label="Expiration date (Optional)"
                type="date"
                value={formData.valid_to ?? ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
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
                className="form-checkbox h-5 w-5 text-grey-100"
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
                  <InputText
                    labelBg="bg-black-2"
                    label="Per user limit"
                    value={formData.max_uses_per_user}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      setFormData((prev) => ({
                        ...prev,
                        max_uses_per_user: e.target.value,
                      }));
                    }}
                  />
                </div>
                <div className="w-full lg:w-1/2">
                  <InputText
                    labelBg="bg-black-2"
                    label="Max uses"
                    value={formData.max_global_uses}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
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
