import React from "react";
import Image from "next/image";
import ChatIcon from "public/img/tickets/chat.svg";
import InProgressTicketIcon from "public/img/tickets/inprogress-ticket.svg";
import ResolveTicketModal from "./ResolveTicketModal";
import Button from "@/components/Button";

type TicketCardProps = {
  onAnswerTicketClick: () => void;
  ticketInfo: any;
};

function TicketCard({ onAnswerTicketClick, ticketInfo }: TicketCardProps) {
  const getStatusClass = () => {
    const lowerValue = String(ticketInfo?.status || "").toLowerCase();
    if (lowerValue === "in progress") {
      return {
        bgColor: "#000000",
        textColor: "text-[#FF5C00]",
      };
    } else if (lowerValue === "closed") {
      return { bgColor: "#000", textColor: "text-[#FF395D]" };
    } else if (lowerValue === "open") {
      return { bgColor: "#000", textColor: "text-[#14C220]" };
    } else if (lowerValue === "resolved") {
      return {
        bgColor: "#000",
        textColor: "text-[#6184FF]",
      };
    } else {
      return {
        bgColor: "#000",
        textColor: "text-grey-700",
      };
    }
  };

  const { bgColor, textColor } = getStatusClass();

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "-";
    const date = new Date(dateString);

    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const seconds = String(date.getUTCSeconds()).padStart(2, "0");

    const formattedDate = `${day}-${hours}-${year.toString().slice(-4)}`;
    return formattedDate;
  };

  return (
    <div className="bg-black-2 md:w-fit w-full flex flex-col py-5">
      <div className="border-b border-black-border pb-4 px-5 flex flex-col gap-6">
        <div className="flex justify-between">
          <InProgressTicketIcon />
          <p
            style={{ backgroundColor: bgColor }}
            className={`${textColor} text-sm px-4 py-2 items-center flex gap-1`}
          >
            {ticketInfo?.status}
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="text-grey-700 text-sm">User</p>
          <p className="text-grey-100 text-sm">{ticketInfo?.user_email}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 border-b border-black-border py-4 px-5">
        <p className="text-grey-700 text-sm">Created</p>
        <p className="text-grey-100 text-sm">
          {formatDate(ticketInfo?.created_at)}
        </p>
      </div>
      <div className="flex flex-col gap-2.5 border-b border-black-border py-4 px-5">
        <p className="text-grey-700 text-sm">Last update</p>
        <p className="text-grey-100 text-sm">
          {formatDate(ticketInfo?.updated_at)}
        </p>
      </div>
      <div className="flex flex-col gap-2.5 border-b border-black-border py-4 px-5">
        <p className="text-grey-700 text-sm">ID</p>
        <p className="text-grey-100 text-sm">{ticketInfo.id}</p>
      </div>
      <div className="flex flex-col gap-2.5 border-b border-black-border py-4 px-5">
        <p className="text-grey-700 text-sm">Order</p>
        <p className="text-grey-100 text-sm">
          {ticketInfo.order
            ? `#${ticketInfo.order?.id} [${ticketInfo.order.quantity}x ${ticketInfo.order.name}]`
            : "-"}
        </p>
      </div>
      <div className="flex flex-col gap-2.5 py-5 px-5">
        <Button
          Icon={ChatIcon}
          disabled={ticketInfo?.status === "closed"}
          variant={"primary"}
          className={`py-4 px-[62.5px]`}
          onClick={onAnswerTicketClick}
        >
          Answer Ticket
        </Button>
        {ticketInfo?.status === "closed" ? (
          <></>
        ) : (
          <ResolveTicketModal ticket={ticketInfo} />
        )}
      </div>
    </div>
  );
}

export default TicketCard;
