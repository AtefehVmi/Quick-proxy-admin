import Dashboard from "public/icons/dashboard.svg";
import Transaction from "public/icons/transaction.svg";
import Traffics from "public/icons/traffics.svg";
import Referrals from "public/icons/referrals.svg";
import Analytics from "public/icons/analytics.svg";
import Tickets from "public/icons/ticket.svg";
import Setting from "public/icons/settings.svg";
import Orders from "public/icons/orders.svg";
import Users from "public/icons/users.svg";
import Coupons from "public/icons/coupon.svg";

const generalItems = [
  {
    text: "Dashboard",
    key: "dashboard",
    href: "/",
    icon: Dashboard,
    category: "general",
  },
  {
    text: "Traffics",
    key: "traffics",
    href: "/traffics",
    icon: Traffics,
    category: "general",
  },
  {
    text: "Users",
    key: "users",
    href: "/users",
    icon: Users,
    category: "general",
  },
  {
    text: "Orders",
    key: "orders",
    href: "/orders",
    icon: Orders,
    category: "general",
  },
  {
    text: "Transactions",
    key: "transactions",
    href: "/transactions",
    icon: Transaction,
    category: "general",
  },
  // {
  //   text: "Referrals",
  //   key: "referrals",
  //   href: "/referrals",
  //   icon: Referrals,
  //   category: "general",
  // },
  {
    text: "Analytics",
    key: "analytics",
    href: "/analytics",
    icon: Analytics,
    category: "general",
  },
  {
    text: "Coupons",
    key: "coupons",
    href: "/coupons",
    icon: Coupons,
    category: "general",
  },
  {
    text: "Settings",
    key: "settings",
    href: "/settings",
    icon: Setting,
    category: "general",
  },
  {
    text: "Tickets",
    key: "tickets",
    href: "/tickets",
    icon: Tickets,
    category: "general",
  },
];

export { generalItems };
