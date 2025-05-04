"use client";
import { Input, Modal, PasswordInput } from "@/components";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import EditIcon from "public/icons/pencil.svg";
import React, { useState } from "react";

type Props = {
  user: any;
};

const EditResidentialModal: React.FC<Props> = ({ user }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [username, setUsername] = useState<string>(
    user?.residentials?.[0]?.username ?? ""
  );
  const [password, setPassword] = useState<string>(
    user?.residentials?.[0]?.password ?? ""
  );

  const handleOpenSettingModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseSettingModal = () => {
    setIsModalOpen(false);
  };

  const settingButtons = [
    <Button
      key="cancel"
      variant="text"
      className="font-normal"
      onClick={handleCloseSettingModal}
    >
      Cancel
    </Button>,
    <Button
      key="continue"
      className="px-5 py-4 font-normal"
      variant="primary"
      onClick={handleCloseSettingModal}
    >
      Save changes
    </Button>,
  ];

  return (
    <div>
      <Button
        Icon={EditIcon}
        variant="text"
        onClick={handleOpenSettingModal}
        className="text-primary-400"
      >
        Change
      </Button>
      <Modal
        buttons={settingButtons}
        className="bg-black-2"
        isOpen={isModalOpen}
        handleClose={handleCloseSettingModal}
        title="Residental Settings"
      >
        <div className="p-8 gap-8 flex-col w-full flex border-b border-black-border">
          <InputText
            labelBg="bg-black-2"
            label="Username"
            className="w-full"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <InputText
            labelBg="bg-black-2"
            label="Password"
            value={password}
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
};

export default EditResidentialModal;
