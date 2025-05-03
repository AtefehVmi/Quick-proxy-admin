import Image from "next/image";
import React from "react";
import DoughnutIcon from "public/img/common/doughnut.svg";
import EditAmountModal from "./EditAmountModal";

type ResidentialUsage = {
  usedTraffic?: string | number;
  availableTraffic?: string | number;
};

type Residential = {
  subuser_id?: string;
};

type User = {
  residential_usage?: ResidentialUsage;
  residentials?: Residential[];
};

type UserDataProps = {
  user: User;
};

const UserData: React.FC<UserDataProps> = ({ user }) => {
  return (
    <div className="py-5 px-5 max-w-full bg-white rounded-10 border-borderGray border flex lg:flex-row flex-col gap-5 items-center lg:items-center lg:justify-between">
      <div className="flex gap-16">
        <div className="flex gap-5">
          <DoughnutIcon />
          <div className="flex flex-col gap-2">
            <p className="text-primaryBlue text-28 font-medium leading-12">
              {user?.residential_usage?.usedTraffic
                ? +parseFloat(
                    user?.residential_usage?.usedTraffic.toString()
                  ).toFixed(2)
                : 0}{" "}
              <span className="text-sm">GB</span>
            </p>
            <p className="text-sm">Total Used</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 lg:pl-2 pl-16">
          <p className="text-primaryBlue text-28 font-medium leading-12">
            {user?.residential_usage?.availableTraffic
              ? +parseFloat(
                  user?.residential_usage?.availableTraffic.toString()
                ).toFixed(2)
              : 0}{" "}
            <span className="text-sm">GB</span>
          </p>
          <p className="text-sm">Current Amount</p>
        </div>
        <div className="flex flex-col gap-2 lg:pl-2 pl-16">
          <p className="text-primaryBlue text-28 font-medium leading-12">
            {user?.residentials?.[0]?.subuser_id ?? "-"}
          </p>
          <p className="text-sm">Sub User Id</p>
        </div>
      </div>

      <EditAmountModal />
    </div>
  );
};

export default UserData;
