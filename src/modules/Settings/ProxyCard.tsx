"use client";
import React, { useState } from "react";
import EditPlanModal from "./EditPlanModal";
import Image from "next/image";
import { ToggleButton } from "@/components";

type Plan = {
  name: string;
  ppu: number;
  duration: string;
};

export type Product = {
  id: number;
  name: string;
  icon: string;
  plans: Plan[];
};

type ProxyCardProps = {
  proxy: any;
};

function ProxyCard({ proxy }: ProxyCardProps) {
  const [plans, setPlans] = useState<Plan[]>(proxy.plans);

  const handleChangeStatus = (index: number) => {
    const updatedPlans = [...proxy.plans];
    updatedPlans[index].enabled = !updatedPlans[index].enabled;
    setPlans(updatedPlans);
  };

  return (
    <div className="flex flex-col md:flex-row just items-center rounded-lg justify-between bg-black-2 p-5 relative">
      <div className="flex flex-col md:flex-row items-center w-full">
        <div className="flex items-center gap-5 lg:basis-1/5 lg:border-r border-black">
          <proxy.icon className="text-primary-400" />
          <div className="flex flex-col items-center md:items-start pl-0 md:pl-6 pr-0 md:pr-8 mb-4 md:mb-0">
            <h3 className="md:text-lg text-sm text-grey-100">
              {proxy.name + " " + proxy.productName}
            </h3>
          </div>
        </div>
        <div className="flex flex-wrap md:flex-nowrap justify-center lg:justify-start items-center gap-4 md:gap-0 w-full md:w-auto">
          {proxy.plans.map((plan: any) => (
            <div
              className="px-5 lg:border-r border-black last:border-0"
              key={plan.id}
            >
              <div className="min-w-[210px] w-full">
                <div className="flex justify-between">
                  {plan.name}
                  <ToggleButton
                    checked={plan.active}
                    onClick={() => handleChangeStatus(plan.id)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-grey-700">Price per proxy</p>
                  <span className="text-primary-400 font-semibold">
                    ${plan.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 md:mt-0 md:absolute md:right-4">
        <EditPlanModal proxy={proxy} />
      </div>
    </div>
  );
}

export default ProxyCard;
