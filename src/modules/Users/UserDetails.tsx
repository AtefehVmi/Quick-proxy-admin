"use client";

import React, { useState, useEffect, useRef } from "react";
import { PasswordInput, Modal, Input, ToggleButton } from "@/components";
import { updateUser } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

type UserAnalytics = {
  referred_survey?: string;
  cpc_referrer?: string;
};

type UserType = {
  id: number | string;
  email: string;
  is_active: boolean;
  email_verified: boolean;
  analytics?: UserAnalytics;
  last_login?: string;
  date_joined: string;
};

interface UserDetailsProps {
  user: UserType;
}

const UserDetails: React.FC<UserDetailsProps> = ({ user }) => {
  const router = useRouter();
  const [userDetails, setUserDetails] = useState<UserType>(user);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isActive, setIsActive] = useState<boolean>(user.is_active);
  const [isVerified, setIsVerified] = useState<boolean>(user.email_verified);
  const [pendingActiveStatus, setPendingActiveStatus] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const menuIconRef = useRef<HTMLDivElement | null>(null);
  const { data, loading, error, fetch } = useFetch(updateUser, false);

  const handleToggleActive = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPendingActiveStatus(e.target.checked);
    setIsModalOpen(true);
  };

  useEffect(() => {
    setIsActive(user.is_active);
    setIsVerified(user.email_verified);
  }, [user]);

  const handleToggleVerified = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updates = { email_verified: e.target.checked };
    fetch(user.id, updates)
      .then((res: any) => {
        router.refresh();
      })
      .catch((err: any) => console.log("Error updating status", err));
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      menuIconRef.current &&
      !menuIconRef.current.contains(event.target as Node)
    ) {
      setIsDropdownOpen(false);
    }
  };

  const handleCancelActive = () => {
    setIsModalOpen(false);
  };

  const handleConfirmActive = () => {
    const updates = {
      is_active: pendingActiveStatus,
    };

    fetch(user.id, updates)
      .then(() => {
        router.refresh();
      })
      .catch((err: any) => console.log("Error updating status", err));
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const buttons = [
    <Button key="cancel" onClick={handleCancelActive}>
      Cancel
    </Button>,
    <Button
      key="confirm"
      onClick={handleConfirmActive}
      variant={"primary"}
      className={`px-5 py-4`}
    >
      Confirm
    </Button>,
  ];

  return (
    <div className="relative max-w-full bg-black-2">
      <div className="px-4 py-5 border-b border-black-border">
        <h2 className="text-grey-600">User Information</h2>
      </div>
      <div className="px-4 flex lg:flex-row flex-col gap-4 lg:items-center lg:justify-between py-5">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex flex-col gap-1 flex-wrap">
            <p className="text-grey-700 text-18 font-semibold leading-12">
              {userDetails?.email}
            </p>
            <p className="text-sm font-medium text-grey-700">
              ID: <span className="text-white"> {userDetails?.id}</span>
            </p>
            <p className="text-sm font-medium text-grey-700">
              Survey:{" "}
              <span className="text-white">
                {userDetails?.analytics?.referred_survey ?? "-"}
              </span>
            </p>
            <p className="text-sm font-medium text-grey-700">
              CPC referrer:{" "}
              <span className="text-white">
                {userDetails?.analytics?.cpc_referrer ?? "-"}
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-10">
          <div className="flex flex-col gap-2 justify-stretch items-start">
            <div className="w-full flex gap-16 justify-between items-center p-3.5 bg-black-3">
              <p className="text-grey-700 text-sm 2xl:text-base">Last Login:</p>
              <p className="text-white font-medium text-sm 2xl:text-base">
                {userDetails?.last_login
                  ? new Date(userDetails?.last_login).toLocaleString()
                  : "-"}
              </p>
            </div>
            <div className="w-full flex gap-10 justify-between items-center p-3.5 bg-black-3">
              <p className="text-grey-700 text-sm 2xl:text-base">
                Register Date:
              </p>
              <p className="text-white font-medium text-sm 2xl:text-base">
                {new Date(userDetails?.date_joined).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div>
          <div className="p-3.5 flex gap-8 justify-between bg-black-3">
            <p className="text-grey-700">Is Active</p>
            <ToggleButton
              onClick={handleToggleActive}
              checked={isActive}
              loading={loading}
            />
          </div>
          <div className="p-3.5 flex gap-8 justify-between bg-black-3 mt-2">
            <p className="text-grey-700">Is Verified</p>
            <ToggleButton
              onClick={handleToggleVerified}
              checked={isVerified}
              loading={loading}
            />
          </div>
        </div>
      </div>
      <Modal
        isOpen={isModalOpen}
        handleClose={handleCancelActive}
        buttons={buttons}
        className={`bg-black-2 rounded-2xl`}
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

export default UserDetails;
