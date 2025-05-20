"use client";
import React, { useEffect, useState } from "react";
import TopUpButton from "./TopUpButton";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getAccountDetails } from "@/services/customApi";

type User = {
  user_id: string | number;
  balance?: number | string | null;
};

type UserWalletProps = {
  user: User[];
};

const UserWallet: React.FC<UserWalletProps> = ({ user }) => {
  const [userDetails, setUserDetails] = useState<User>(user[0]);

  const { data } = useQuery({
    queryKey: QUERY_KEYS.ACCOUNT,
    queryFn: () => getAccountDetails(),
  });

  console.log(data);

  useEffect(() => {
    setUserDetails(user[0]);
  }, [user]);

  const handleTopUpSuccess = (updatedUser: User) => {
    setUserDetails((prevState) => ({
      ...prevState,
      balance: updatedUser.balance,
    }));
  };

  const formatAmount = (amount: number | string | null | undefined) => {
    if (amount === undefined || amount === null) return "-";
    const formattedAmount = parseFloat(amount as string);
    return formattedAmount === 0
      ? "$0.00"
      : `$${formattedAmount.toFixed(2)?.toLocaleString()}`;
  };

  return (
    <div className="p-4 h-full bg-balance text-white flex flex-col gap-4">
      <div className="gap-4 flex-col items-center grow">
        <div className="text-grey-400 text-lg">Balance</div>
      </div>
      <div className="flex justify-between gap-2">
        <div>
          <p className="text-3xl font-bold mb-1">
            {formatAmount(userDetails?.balance)}
          </p>{" "}
        </div>
        <TopUpButton
          id={userDetails.user_id}
          onTopUpSuccess={handleTopUpSuccess}
        />
      </div>
    </div>
  );
};

export default UserWallet;
