"use client";

import Button from "../Button";
import ModalPort from "./ModalPort";
import CloseIcon from "public/img/common/close-modal.svg";

interface ModalProps {
  isOpen: boolean;
  handleClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
  childrenClassName?: string;
  hasNoBorder?: boolean;
  buttons: React.ReactNode[];
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  handleClose,
  children,
  title,
  className,
  childrenClassName,
  hasNoBorder,
  buttons,
}) => {
  if (isOpen) {
    return (
      <ModalPort selector="#modal">
        <div>
          <div
            onClick={handleClose}
            className="h-full bg-black/50 fixed top-0 left-0 overflow-hidden z-50 flex flex-col justify-center items-center w-full"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="z-50 absolute w-[95%] md:w-[610px]"
            >
              <div
                style={{ boxShadow: "0px 0px 20px 0px #0000000D" }}
                className={`bg-black-2 ${className ?? ""}`}
              >
                <div
                  className={`flex justify-between px-4 md:pt-7 md:pb-2 md:p-6 border-b border-black-border ${
                    title ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  {title && (
                    <p className="text-lg text-grey-700 font-normal">{title}</p>
                  )}
                  <Button
                    Icon={CloseIcon}
                    aria-label="close"
                    onClick={handleClose}
                    variant="text"
                    className="p-2"
                  />
                </div>
                <div className={`${childrenClassName ?? ""}`}>{children}</div>
                <div className="flex justify-end gap-8 items-center py-3.5 px-8">
                  {buttons.map((Button, index) => (
                    <div key={index}>{Button}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ModalPort>
    );
  }
  return null;
};

export default Modal;
