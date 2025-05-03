"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import CloseIcon from "public/img/sidebar/close-sidebar.svg";
import { generalItems } from "./SidebarList";
import { useScreenContext } from "@/contexts/ScreenContext";
import SideBarLogo from "public/logo.svg";

type SidebarItem = {
  text: string;
  key: string;
  href: string;
  icon: React.FC<React.SVGProps<SVGElement>>;
  category: string;
};

const Sidebar = ({
  isSidebarOpen,
  toggleSidebar,
}: {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}) => {
  const { isDesktopScreen } = useScreenContext();
  const [activeMenuGeneral, setIsACtiveMenuGeneral] =
    useState<SidebarItem | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const activeGeneral =
      generalItems.find((menu) => menu.href === pathname) || null;
    setIsACtiveMenuGeneral(activeGeneral);
  }, [pathname]);

  return (
    <div
      className={`fixed z-50 md:static bg-black-2 md:z-auto h-screen text-15 px-4 text-white bg-primaryBlack flex flex-col transition-transform transform border-r border-black-border ${
        isDesktopScreen || isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className={`items-center pb-13 flex justify-between`}>
        <div
          className={`justify-center gap-2.5 md:pt-6 flex items-center w-full  pr-13`}
        >
          <Link href={"/"}>
            <SideBarLogo />
          </Link>
        </div>
        {!isDesktopScreen && (
          <div className="flex justify-end mb-4" onClick={toggleSidebar}>
            <CloseIcon />
          </div>
        )}
      </div>

      <div className="flex flex-col h-full">
        <div className="grow h-full">
          {generalItems.map((item) => (
            <div
              key={item.key}
              className={`rounded-10 ${
                activeMenuGeneral?.href === item.href ? "bg-black" : ""
              }`}
            >
              <Link
                href={item.href}
                onClick={toggleSidebar}
                className={`p-4 flex items-center gap-5 pr-20`}
              >
                <item.icon />
                <p>{item.text}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
