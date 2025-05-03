"use client";
import React from "react";
import OverviewCard from "../Dashboard/OverviewCard";
import moneyIcon from "/public/img/dashboard/total-income.svg";
import giftIcon from "/public/img/common/gift.svg";
import medalIcon from "/public/img/common/medal.svg";
import ReferralsTable from "./ReferralsTable";

const data = [
  {
    referrerEmail: "referrer1@example.com",
    userEmail: "user1@example.com",
    orders: 5,
    price: 100.25,
    date: "2023-06-15",
  },
  {
    referrerEmail: "referrer2@example.com",
    userEmail: "user2@example.com",
    orders: 10,
    price: 250.75,
    date: "2023-06-20",
  },
  {
    referrerEmail: "referrer3@example.com",
    userEmail: "user3@example.com",
    orders: 3,
    price: 50.0,
    date: "2023-06-25",
  },
];

const details = [
  { title: "Total Reward Balance", amount: "$835", icon: giftIcon },
  { title: "Total Earned Money", amount: "$1234.83", icon: moneyIcon },
  {
    title: "Top Earning User",
    amount: "emailadress7893@gmail.com",
    icon: medalIcon,
  },
];

function ReferralsDetails() {
  return (
    <div className="pt-6 flex w-full px-2.5 md:px-5 flex-col gap-5">
      <div className="w-full flex flex-col lg:flex-row gap-5 my-5">
        {details.map((item, index) => (
          <OverviewCard value={item} key={index} />
        ))}
      </div>

      <ReferralsTable data={data} />
    </div>
  );
}

export default ReferralsDetails;
