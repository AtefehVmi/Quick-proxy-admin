import React from "react";
import Image, { StaticImageData } from "next/image";
import cn from "@/utils/cn";

type OverviewCardProps = {
  value: {
    title: string;
    amount: number | string;
    icon: StaticImageData | React.ComponentType<React.SVGProps<SVGSVGElement>>;
  };
  isSelected?: boolean;
  onClick?: () => void;
};

function OverviewCard({
  value,
  isSelected = false,
  onClick,
}: OverviewCardProps) {
  return (
    <div
      className={cn(
        `bg-black-2 w-full px-5 py-4 relative border`,
        isSelected ? "border-primary-400" : "border-transparent",
        onClick && "cursor-pointer"
      )}
      onClick={onClick}
    >
      <div className="flex flex-col 2xl:flex-row items-center justify-between">
        <p className="text-primary-400 text-lg xl:text-2xl font-bold">
          {typeof value.amount === "number"
            ? value.amount.toLocaleString()
            : value.amount}
        </p>
      </div>
      <p className="text-left text-sm text-grey-600 mt-1.5">{value.title}</p>
      {typeof value.icon === "function" ? (
        <value.icon className="absolute right-0 bottom-0 w-19.5 h-19.5" />
      ) : (
        <Image src={value.icon} alt="" className="absolute right-0 bottom-0" />
      )}
    </div>
  );
}

export default OverviewCard;
