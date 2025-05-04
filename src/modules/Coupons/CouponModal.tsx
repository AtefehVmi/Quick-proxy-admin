"use client";

import { Input, Modal, Select } from "@/components";
import Autocomplete, { Option } from "@/components/Autocomplete";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import { createCoupons, editCoupon } from "@/services/Api";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, ChangeEvent } from "react";

type CouponFormType = {
  id?: string;
  code: string;
  discount_type: string | null;
  product: number | null;
  max_uses_per_user: string;
  max_global_uses: string;
  valid_to: string | null;
  discount: string;
};

type CouponModalProps = {
  isOpen: boolean;
  handleClose: () => void;
  initialData?: CouponFormType;
};

const CouponModal: React.FC<CouponModalProps> = ({
  isOpen,
  handleClose,
  initialData,
}) => {
  const router = useRouter();

  const initialFormValue: CouponFormType = {
    code: "",
    discount_type: null,
    product: null,
    max_uses_per_user: "",
    max_global_uses: "",
    valid_to: null,
    discount: "",
  };

  const [formData, setFormData] = useState<CouponFormType>(
    initialData ?? initialFormValue
  );
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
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

    if (formData?.id) {
      editCoupon(formData.id, {
        code: formData.code,
        discount_type: formData.discount_type ?? "",
        product: formData.product ?? null,
        valid_to: formData.valid_to,
        valid_from: new Date(),
        discount: formData.discount,
        max_uses_per_user: formData.max_uses_per_user ?? null,
        max_global_uses: formData.max_global_uses ?? null,
      }).then(() => {
        handleClose();
        router.refresh();
      });
    } else {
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
    }
  };

  const buttons = [
    <Button key={"cancel"} type="reset" onClick={handleClose}>
      Cancel
    </Button>,
    <Button
      key={"accept"}
      className={"px-4 py-3"}
      variant={"primary"}
      type={"submit"}
      onClick={handleSubmit}
    >
      Save
    </Button>,
  ];

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  return (
    <Modal
      buttons={buttons}
      className={`bg-black-2`}
      isOpen={isOpen}
      handleClose={handleClose}
      title={"Create/Edit Coupon"}
    >
      <div className="flex flex-col gap-5 p-6 border-y border-black-border">
        <div>
          <InputText
            label={"Name"}
            placeholder={"Enter"}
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
              label={"Type"}
              options={typeOptions}
              onChange={(v) => {
                setFormData((prev) => ({
                  ...prev,
                  discount_type: v ? v.value : null,
                }));
              }}
              value={formData.discount_type}
            />
          </div>
          <div className="w-full lg:w-1/2">
            <InputText
              label={"Amount"}
              placeholder={"Enter"}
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
              label={"Product"}
              options={productOptions}
              onChange={(v) => {
                setFormData((prev) => ({
                  ...prev,
                  product: v ? v.value : null,
                }));
              }}
              value={formData.product}
            />
          </div>
          <div className="w-full lg:w-1/2">
            <InputText
              label={"Expiration date (Optional)"}
              type={"date"}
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
                <InputText
                  label={"Per user limit"}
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
                  label={"Max uses"}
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
  );
};

export default CouponModal;
