"use client";
import { usePathname } from "next/navigation";
import React from "react";
import DashboardIcon from "public/icons/dash-header.svg";
import UsersIcon from "public/icons/users-header.svg";
import OrdersIcon from "public/img/navbar/navbar-orders.svg";
import TransactionIcons from "public/img/navbar/navbar-transaction.svg";
import SettingsIcon from "public/img/navbar/navbar-settings.svg";
import TicketIcon from "public/img/navbar/navbar-ticket.svg";
import TrafficsIcons from "public/img/navbar/navbar-traffic.svg";
import CouponsIcon from "public/img/navbar/coupon.svg";
import Link from "next/link";

type PathMap = {
  [key: string]: {
    name: React.ReactNode;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  };
};

const PATH_MAP: PathMap = {
  "/": { name: "Dashboard", icon: DashboardIcon },
  "/users": { name: "Users", icon: UsersIcon },
  "/orders": { name: "Orders", icon: OrdersIcon },
  "/transactions": { name: "Transactions", icon: TransactionIcons },
  "/settings": { name: "Settings", icon: SettingsIcon },
  "/tickets": { name: "Tickets", icon: TicketIcon },
  "/traffics": { name: "Traffics", icon: TrafficsIcons },
  "/coupons": { name: "Coupons", icon: CouponsIcon },
};

const ActivePage = () => {
  const pathname = usePathname();

  let activePage = PATH_MAP[pathname];
  if (!activePage && pathname.startsWith("/users/")) {
    activePage = {
      name: (
        <>
          <Link href={"/users"}>User</Link> / User Details
        </>
      ),
      icon: UsersIcon,
    };
  } else if (!activePage && pathname.startsWith("/tickets/")) {
    activePage = {
      name: (
        <>
          <Link href={"/tickets"}>Tickets</Link> / Ticket Details
        </>
      ),
      icon: TicketIcon,
    };
  }

  return (
    <div className="flex gap-2.5 items-center">
      {activePage && (
        <div className="hidden md:block">
          <activePage.icon />
        </div>
      )}
      <p>{activePage?.name}</p>
    </div>
  );
};

export default ActivePage;
