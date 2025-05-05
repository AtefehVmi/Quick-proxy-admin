import React, { useState, ChangeEvent } from "react";
import { Modal } from "@/components";
import plusIcon from "public/img/common/add.svg";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import Autocomplete, { Option } from "@/components/Autocomplete";
import { createCoupon } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { toast } from "react-toastify";

type CouponFormType = {
  code: string;
  discount_type: string;
  discount: number;
  quantity: number;
  starts_at: string;
  expires_at: string;
};

function NewCouponModal() {
  const initialFormValue: CouponFormType = {
    code: "",
    discount_type: "",
    quantity: 0,
    starts_at: "",
    expires_at: "",
    discount: 0,
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [formData, setFormData] = useState<CouponFormType>(initialFormValue);
  const { fetch: couponFetch } = useFetch(createCoupon, false, {
    toastOnError: true,
  });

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

  const handleSubmit = async () => {
    let isError = false;

    Object.keys(formData).forEach((key) => {
      if (key === "max_uses_per_user" || key === "max_global_uses") return;
      if (!formData[key as keyof CouponFormType]) {
        isError = true;
      }
    });

    if (isError) return;

    try {
      const payload = {
        code: formData.code ?? "",
        discount_type: formData.discount_type ?? "",
        discount: formData.discount ?? 0,
        quantity: formData.quantity,
        starts_at: formData.starts_at,
        expires_at: formData.expires_at,
      };

      await couponFetch(payload);
      toast.success("Successfully created!");
    } catch (error) {
      console.log("failed", error);
      setFormData(initialFormValue);
    }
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
                    discount_type: v.value,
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
                    discount: Number(e.target.value),
                  }));
                }}
              />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full lg:w-1/2">
              <InputText
                type="date"
                labelBg="bg-black-2"
                label="Start date"
                value={formData.starts_at}
                onChange={(v) => {
                  setFormData((prev) => ({
                    ...prev,
                    starts_at: v.target.value,
                  }));
                }}
              />
            </div>
            <div className="w-full lg:w-1/2">
              <InputText
                labelBg="bg-black-2"
                label="Expiration date"
                type="date"
                value={formData.expires_at ?? ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setFormData((prev) => ({
                    ...prev,
                    expires_at: e.target.value,
                  }));
                }}
              />
            </div>
          </div>
          <div className="w-full">
            <InputText
              labelBg="bg-black-2"
              label="Quantity"
              type="number"
              value={formData.quantity ?? ""}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setFormData((prev) => ({
                  ...prev,
                  quantity: Number(e.target.value),
                }));
              }}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default NewCouponModal;
