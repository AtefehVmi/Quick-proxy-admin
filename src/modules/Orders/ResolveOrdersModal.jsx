"use client"
import React,{useState} from 'react'
import { Button ,Modal} from '@/components'
import Image from "next/image";
import infoIcon from "/public/img/common/info.svg";
function ResolveOrdersModal({title}) {
    const [isModalOpen, setIsModalOpen] = useState(false);
   
    const handleOpenModal = () => {
      setIsModalOpen(true);
    };
    const handleCloseModal = () => {
      setIsModalOpen(false);
    };
   
  const buttons = [
    <Button key={"cancel"} onClick={handleCloseModal}>
      Cancel
    </Button>,
    <Button
      key={"accept"}
      className={"px-4 py-3"}
      variant={"primary"}
      onClick={handleCloseModal}
    >
      Resolve {title}
    </Button>,
  ];

  return (
    <div>
      <div
        onClick={handleOpenModal}
        className={`text-labelOrange text-sm bg-labelOrange/10 rounded-full px-3 py-2 flex gap-1`}
      >
        <Image width={16} height={16} alt="" src={infoIcon} />
        Resolve Now
      </div>
      <Modal
        buttons={buttons}
        className={`bg-white rounded-2xl`}
        isOpen={isModalOpen}
        handleClose={handleCloseModal}
        title={"Are you sure you want to resolve order “5483957822”? "}
      >
        <div className="px-8 py-5 gap-6 flex-col w-full flex">
          You are accepting the order “5483957822” which is underpaid. Are you
          sure about this action?
        </div>
      </Modal>
    </div>
  );
}

export default ResolveOrdersModal
