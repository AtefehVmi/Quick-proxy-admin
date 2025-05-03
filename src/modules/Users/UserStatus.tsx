"use client";
import { ToggleButton, Modal } from "@/components";
import React, { useState, useEffect, ChangeEvent } from "react";
import { updateUser } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

interface User {
  is_active: boolean;
  is_staff: boolean;
  email_verified: boolean;
  is_superuser?: boolean;
}

interface UserStatusProps {
  id: number | string;
  user: User;
}

const UserStatus: React.FC<UserStatusProps> = ({ id, user }) => {
  const { fetch } = useFetch(updateUser, false);
  const router = useRouter();

  const [isActive, setIsActive] = useState(user.is_active === true);
  const [isAdmin, setIsAdmin] = useState(user.is_staff);
  const [isVerified, setIsVerified] = useState(user.email_verified);
  const [isSuperUser, setIsSuperUser] = useState(user.is_superuser || false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingActiveStatus, setPendingActiveStatus] = useState(false);

  const handleToggleVerified = (e: ChangeEvent<HTMLInputElement>) => {
    const updates = { email_verified: e.target.checked };
    fetch(id, updates)
      .then(() => {
        router.refresh();
      })
      .catch((err: unknown) => console.log("Error updating status", err));
  };

  const handleToggleActive = (e: ChangeEvent<HTMLInputElement>) => {
    setPendingActiveStatus(e.target.checked);
    setIsModalOpen(true);
  };

  const handleConfirmActive = () => {
    const updates = {
      is_active: pendingActiveStatus,
    };

    fetch(id, updates)
      .then(() => {
        router.refresh();
      })
      .catch((err: unknown) => console.log("Error updating status", err));
    setIsModalOpen(false);
  };

  const handleCancelActive = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    setIsActive(user.is_active === true);
    setIsVerified(user.email_verified);
    setIsAdmin(user.is_staff);
    setIsSuperUser(user.is_superuser || false);
  }, [user]);

  const buttons = [
    <Button key="cancel" onClick={handleCancelActive}>
      Cancel
    </Button>,
    <Button
      key="confirm"
      onClick={handleConfirmActive}
      variant="primary"
      className="px-5 py-4"
    >
      Confirm
    </Button>,
  ];

  return (
    <div className="bg-white max-w-full rounded-10 border-lightGray border flex flex-col gap-4">
      <div className="border-b flex justify-between items-center w-full p-7">
        <div className="flex gap-2 flex-col">
          <p className="text-primaryBlack text-base font-semibold">
            Is Verified
          </p>
          <p className="text-secondaryBlack text-15">
            User verified their email address.
          </p>
        </div>
        <ToggleButton onClick={handleToggleVerified} checked={isVerified} />
      </div>
      <div className="border-b flex justify-between items-center w-full p-7">
        <div className="flex gap-2 flex-col">
          <p className="text-primaryBlack text-base font-semibold">Is Active</p>
          <p className="text-secondaryBlack text-15">
            Disables the user without deleting their account.
          </p>
        </div>
        <ToggleButton onClick={handleToggleActive} checked={isActive} />
      </div>
      <Modal
        isOpen={isModalOpen}
        handleClose={handleCancelActive}
        buttons={buttons}
        className="bg-white rounded-2xl"
      >
        <p className="px-8 pb-2.5 text-18 font-medium w-full">
          Are you sure you want to {pendingActiveStatus ? "active" : "deactive"}{" "}
          user account?
        </p>
        <div className="px-8 pb-5 gap-6 flex-col w-full flex">
          <p>
            They will {pendingActiveStatus ? "gain" : "lose"} access to the user
            panel and related functionalities.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default UserStatus;
