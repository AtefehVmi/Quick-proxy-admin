"use client";
import React, { useEffect, useState, ChangeEvent } from "react";
import TicketCard from "./TicketCard";
import ChatCard from "./ChatCard";
import AttachIcon from "public/img/tickets/attach.svg";
import ClosedAlert from "./ClosedAlert";
import SendButtonModal from "./ResolveTicketModal";
import useFetch from "@/hooks/useFetch";
import { createMessage } from "@/services/Api";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

type TicketDetailsProps = {
  ticket: any;
};

function TicketDetails({ ticket }: TicketDetailsProps) {
  const [ticketInformation, setTicketInformation] = useState<any>(ticket);
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [message, setMessage] = useState("");

  const router = useRouter();

  const { data, loading, fetch } = useFetch(createMessage, false, {
    toastOnError: true,
  });

  const handleAnswerTicketClick = () => {
    setIsInputVisible((prev) => !prev);
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const sendMessage = () => {
    const payload = {
      message: message,
      ticket: ticket.id,
    };
    fetch(payload).then(() => {
      setMessage("");
      router.refresh();
    });
  };

  useEffect(() => {
    let reversedMessages = ticket.messages;
    if (ticket?.messages) {
      reversedMessages = [...ticket.messages].reverse();
    }
    setTicketInformation({
      ...ticket,
      messages: reversedMessages,
    });
  }, [ticket]);

  return (
    <div>
      <div className="grid lg:grid-cols-16 2xl:grid-cols-24 my-5">
        <div className="col-span-12 lg:col-span-5 2xl:col-span-5 h-full w-full">
          <TicketCard
            ticketInfo={ticketInformation}
            onAnswerTicketClick={handleAnswerTicketClick}
          />
        </div>
        <div className="min-h-full col-span-12 lg:col-span-11 2xl:col-span-19 flex flex-col gap-5 justify-between">
          <div className="w-full flex flex-col gap-5">
            {ticketInformation.status === "CLOSED" && <ClosedAlert />}
            <ChatCard
              message={{
                created_at: ticket.created_at,
                message: ticket.description,
                email: ticket.user_email,
                user: ticket.user,
              }}
            />
            {ticketInformation?.messages?.reverse().map((message: any) => (
              <ChatCard key={message.id} message={message} />
            ))}
          </div>
          {isInputVisible && (
            <div className="mt-5">
              <textarea
                rows={4}
                value={message}
                onChange={handleChange}
                className="w-full pl-5 pb-10 pt-5 focus:outline-1 focus:outline-primary-400 border border-gray-700"
                placeholder="Type your answer here..."
              />
              <div className="flex gap-2.5 justify-end mt-2.5">
                <Button Icon={AttachIcon} className={"px-8 py-2.5 font-normal"}>
                  Attach File
                </Button>
                <Button
                  onClick={sendMessage}
                  className={"px-8 py-2.5 font-normal"}
                  variant={"primary"}
                  loading={loading}
                >
                  Send
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TicketDetails;
