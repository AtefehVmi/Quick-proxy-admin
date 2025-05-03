"use client";

import HamburgerIcon from "public/icons/hamburger.svg";
import React from "react";
import ActivePage from "./ActivePage";
import Profile from "./Profile";

const Navbar = ({
  isSidebarOpen,
  toggleSidebar,
}: {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}) => {
  return (
    <div className="py-5 pl-7 pr-5 flex border-b bg-black-2 border-black-border">
      <div className="grow flex gap-2.5 items-center">
        <div className="md:hidden" onClick={toggleSidebar}>
          {isSidebarOpen ? <></> : <HamburgerIcon />}
        </div>
        <ActivePage />
      </div>
      <div className="flex items-center">
        <Profile />
      </div>
    </div>
  );
};

export default Navbar;
