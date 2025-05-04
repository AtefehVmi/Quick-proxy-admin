"use client";

import React, { useState } from "react";
import { Modal } from "@/components";
import useFetch from "@/hooks/useFetch";
import { patchTicket } from "@/services/Api";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

function ResolveTicketModal({ ticket }: { ticket: any }) {
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();

  const { loading, fetch } = useFetch(patchTicket, false, {
    toastOnError: true,
  });

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  const handleResolve = () => {
    fetch(ticket.id, { status: "RESOLVED" }).then(() => {
      router.refresh();
      setIsOpen(false);
    });
  };

  const buttons = [
    <Button
      key={"cancel"}
      variant="text"
      className="font-normal"
      onClick={handleCloseModal}
    >
      Cancel
    </Button>,
    <Button
      key={"accept"}
      className={"px-4 py-3 font-normal"}
      variant={"primary"}
      onClick={handleResolve}
    >
      Resolve Order
    </Button>,
  ];

  return (
    <div>
      <Button
        onClick={handleOpenModal}
        variant="outlined"
        className={"px-8 py-2.5 w-full"}
      >
        Resolve
      </Button>
      <Modal buttons={buttons} isOpen={isOpen} handleClose={handleCloseModal}>
        <div className="px-5">
          <p className="text-lg font-semibold text-grey-100">
            Are you sure you want to resolve this conversation?{" "}
          </p>
          <p className="py-2 text-grey-600">
            If you resolve this ticket, the state will change to closed and the
            user is no longer able to send any other messages in this
            conversation.
          </p>
        </div>
      </Modal>
    </div>
  );
}

export default ResolveTicketModal;
