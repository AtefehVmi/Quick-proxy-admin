"use client";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface ModalPortProps {
  children: ReactNode;
  selector: string;
}

const ModalPort = ({ children, selector }: ModalPortProps) => {
  const [element, setElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const target = document.querySelector<HTMLElement>(selector);
    if (target) {
      setElement(target);
    }
  }, [selector]);

  if (!element) return null;

  return createPortal(children, element);
};

export default ModalPort;
