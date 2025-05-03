"use client";
import { Input, Modal, PasswordInput } from "@/components";
import Button from "@/components/Button";
import InputText from "@/components/InputText";
import EditIcon from "public/icons/pencil.svg";
import React, { useState } from "react";

type Residential = {
  username?: string;
  password?: string;
};

type User = {
  residentials?: Residential[];
};

type Props = {
  user: User;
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
    <Button key="cancel" onClick={handleCloseSettingModal}>
      Cancel
    </Button>,
    <Button
      key="continue"
      className="px-5 py-4"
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
        className="bg-white rounded-2xl"
        isOpen={isModalOpen}
        handleClose={handleCloseSettingModal}
        title="Residental Settings"
      >
        <div className="p-8 gap-8 flex-col w-full flex border-b">
          <InputText
            label="Username"
            className="w-full"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <PasswordInput
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
};

export default EditResidentialModal;
