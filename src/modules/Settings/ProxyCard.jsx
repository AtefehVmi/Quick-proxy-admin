"use client";
import React from "react";
import EditPlanModal from "./EditPlanModal";
import Image from "next/image";

function ProxyCard({ proxy }) {
  return (
    <div className="flex flex-col md:flex-row just items-center rounded-10 justify-between bg-white border border-borderGray p-5 relative">
      <div className="flex flex-col md:flex-row items-center w-full">
        <div className="flex items-center gap-5 lg:basis-1/5 lg:border-r border-r-borderGray">
          <Image src={proxy.icon} alt={proxy.name} className="mb-4 md:mb-0" />
          <div className="flex flex-col items-center md:items-start pl-0 md:pl-6 pr-0 md:pr-8 mb-4 md:mb-0">
            <h3 className="md:text-18 text-sm text-blackText">{proxy.name}</h3>
          </div>
        </div>
        <div className="flex flex-wrap md:flex-nowrap justify-center lg:justify-start items-center gap-4 md:gap-0 w-full md:w-auto">
          {proxy.plans.map((plan) => (
            <div className="px-5 lg:border-r last:border-0" key={plan.duration}>
              <p>
                {plan.name}:{" "}
                <span className="text-primaryBlue font-semibold">
                  ${plan.ppu}
                </span>
                /proxy
              </p>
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
