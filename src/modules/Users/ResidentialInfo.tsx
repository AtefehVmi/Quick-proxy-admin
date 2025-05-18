import React from "react";
import AvailGBImage from "public/images/avail-gb.png";
import SubuserImage from "public/images/subuser.png";
import IDIcon from "public/images/used-gb.png";
import EditResidentialModal from "./EditResidentialModal";
import AddGBButton from "./AddGBButton";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUserDetails } from "@/services/customApi";

const ResidentialInfo = ({ user }: { user: any }) => {
  console.log(user);
  const { data: userDetails } = useQuery({
    queryKey: [QUERY_KEYS.USER_DETAILS, user[0]?.user_id],
    queryFn: () => getUserDetails(user[0]?.user_id),
    enabled: !!user[0]?.user_id,
  });

  console.log(userDetails);

  return (
    <div className="w-full h-full rounded-10 bg-black-2 grow flex flex-col pb-7">
      <div className="border-b border-black-border flex items-center py-6 px-4">
        <h2 className="text-grey-600 font-medium">Information</h2>
      </div>
      <div className="py-7 flex flex-col gap-6 px-4 grow">
        <div className="flex flex-wrap lg:flex-nowrap bg-black-3 w-full justify-between px-6 py-6 gap-6 lg:gap-0">
          <div className="basis-full lg:basis-auto">
            <Image src={AvailGBImage} alt="" />
            <div className="flex items-center gap-2">
              <p className="text-primary-400 font-bold text-2xl my-1.5">
                {user?.residential_usage?.availableTraffic
                  ? +parseFloat(
                      user?.residential_usage?.availableTraffic.toString()
                    ).toFixed(2)
                  : 0}{" "}
                GB
              </p>
              <AddGBButton />
            </div>
            <p className="text-sm text-grey-600">Available Traffic</p>
          </div>
          <div className="hidden lg:block border-r border-black"></div>
          <div>
            <Image src={SubuserImage} alt="" />
            <p className="text-primary-400 font-bold text-2xl my-1.5">
              {user?.residential_usage?.usedTraffic
                ? +parseFloat(
                    user?.residential_usage?.usedTraffic.toString()
                  ).toFixed(2)
                : 0}{" "}
              GB
            </p>
            <p className="text-sm text-grey-600">Used Traffic</p>
          </div>
          <div className="border-r border-black"></div>
          <div className="pr-6">
            <Image src={IDIcon} alt="" />
            <p className="text-primary-400 font-bold text-2xl my-1.5">
              {user?.residentials?.[0]?.subuser_id ?? "-"}
            </p>
            <p className="text-sm text-grey-600">Subuser ID</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-between px-4 w-full gap-5 *:p-3 *:gap-1">
        <div className="grow flex justify-between text-sm bg-black-3">
          <p className="text-grey-600">Username:</p>
          <p className="font-semibold text-white">
            {user?.residentials?.[0]?.username}
          </p>
        </div>
        <div className="grow flex justify-between text-sm bg-black-3">
          <p className="text-grey-600">Password:</p>
          <p className="font-semibold text-white">
            {user?.residentials?.[0]?.password}
          </p>
        </div>
        <EditResidentialModal user={user} />
      </div>
    </div>
  );
};

export default ResidentialInfo;
