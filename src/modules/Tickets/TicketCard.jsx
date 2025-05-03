import React from "react";
import Image from "next/image";
import chatIcon from "/public/img/tickets/chat.svg";
import inProgressTicketIcon from "/public/img/tickets/inprogress-ticket.svg";
import { Button } from "@/components";
import ResolveTicketModal from "./ResolveTicketModal";

function TicketCard({ onAnswerTicketClick, ticketInfo }) {
  const getStatusClass = () => {
    const lowerValue = ticketInfo?.status?.toLowerCase();
    if (lowerValue === "in progress") {
      return {
        bgColor: "rgba(255, 243, 233, 1)",
        textColor: "text-primaryOrange",
      };
    } else if (lowerValue === "closed") {
      return { bgColor: "rgba(255, 238, 238, 1)", textColor: "text-error" };
    } else if (lowerValue === "open") {
      return { bgColor: "rgba(230, 243, 255, 1)", textColor: "text-pending" };
    } else if (lowerValue === "resolved") {
      return {
        bgColor: "rgba(244, 250, 244, 1)",
        textColor: "text-succesGreen",
      };
    }
  };

  const { bgColor, textColor } = getStatusClass();
  function formatDate(dateString) {
    const date = new Date(dateString);

    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const seconds = String(date.getUTCSeconds()).padStart(2, "0");

    const formattedDate = `${day}-${hours}-${year.toString().slice(-4)}`;

    return formattedDate;
  }
  return (
    <div className="bg-white md:w-fit w-full flex flex-col rounded-10 border border-borderGray py-5">
      <div className="border-b pb-4 px-5 flex flex-col gap-6">
        <div className="flex justify-between">
          <Image src={inProgressTicketIcon} alt="" />
          <p
            style={{ backgroundColor: bgColor }}
            className={`${textColor} text-sm rounded-full px-4 py-2 items-center flex gap-1`}
          >
            {ticketInfo?.status}
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="text-darkGrey text-sm">User</p>
          <p className="text-blackText text-sm">{ticketInfo?.user_email}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 border-b py-4 px-5">
        <p className="text-darkGrey text-sm">Created</p>
        <p className="text-blackText text-sm">
          {formatDate(ticketInfo?.created_at)}
        </p>
      </div>
      <div className="flex flex-col gap-2.5 border-b py-4 px-5">
        <p className="text-darkGrey text-sm">Last update</p>
        <p className="text-blackText text-sm">
          {formatDate(ticketInfo?.updated_at)}
        </p>
      </div>
      <div className="flex flex-col gap-2.5 border-b py-4 px-5">
        <p className="text-darkGrey text-sm">ID</p>
        <p className="text-blackText text-sm">{ticketInfo.id}</p>
      </div>
      <div className="flex flex-col gap-2.5 border-b py-4 px-5">
        <p className="text-darkGrey text-sm">Order</p>
        <p className="text-blackText text-sm">
          {ticketInfo.order
            ? `#${ticketInfo.order?.id} [${ticketInfo.order.quantity}x ${ticketInfo.order.name}]`
            : "-"}
        </p>
      </div>
      <div className="flex flex-col gap-2.5 py-5 px-5">
        <Button
          icon={chatIcon}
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
