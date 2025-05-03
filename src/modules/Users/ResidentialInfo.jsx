import React from "react";
import DoughnutIcon from "/public/img/common/doughnut.svg?comp";
import IDIcon from "/public/img/dashboard/id.svg?comp";
import EditResidentialModal from "./EditResidentialModal";
import AddGBButton from "./AddGBButton";

const ResidentialInfo = ({ user }) => {
	return (
		<div className="w-full h-full rounded-10 bg-white border grow flex flex-col pb-7">
			<div className="border-b border-b-borderGray flex items-center py-6 px-4">
				<h2 className="text-blackText font-medium">Residential Info</h2>
			</div>
			<div className="py-7 flex flex-col gap-6 px-4 grow">
				<div className="flex flex-wrap lg:flex-nowrap bg-lightBackground border border-borderGray w-full justify-between px-6 py-6 rounded-2xl gap-6 lg:gap-0">
					<div className="basis-full lg:basis-auto">
						<DoughnutIcon />
						<div className="flex items-center gap-2">
							<p className="text-primaryBlue font-medium text-3xl my-1.5">
								{user?.residential_usage?.availableTraffic
									? +parseFloat(
											user?.residential_usage?.availableTraffic
									  ).toFixed(2)
									: 0}{" "}
								GB
							</p>
							<AddGBButton />
						</div>
						<p className="text-sm text-darkGrey">Available Traffic</p>
					</div>
					<div className="hidden lg:block border-r border-borderGray"></div>
					<div>
						<DoughnutIcon />
						<p className="text-primaryBlue font-medium text-3xl my-1.5">
							{user?.residential_usage?.usedTraffic
								? +parseFloat(user?.residential_usage?.usedTraffic).toFixed(2)
								: 0}{" "}
							GB
						</p>
						<p className="text-sm text-darkGrey">Used Traffic</p>
					</div>
					<div className="border-r border-borderGray"></div>
					<div className="pr-6">
						<IDIcon />
						<p className="text-primaryBlue font-medium text-3xl my-1.5">
							{user?.residentials?.[0]?.subuser_id ?? "-"}
						</p>
						<p className="text-sm text-darkGrey">Subuser ID</p>
					</div>
				</div>
			</div>
			<div className="flex flex-col lg:flex-row justify-between px-4 w-full gap-5 *:p-3 *:rounded-lg *:gap-1">
				<div className="grow flex justify-between text-sm bg-lightBackground border border-borderGray">
					<p className="text-darkGrey">Username:</p>
					<p className="font-medium">{user?.residentials?.[0]?.username}</p>
				</div>
				<div className="grow flex justify-between text-sm bg-lightBackground border border-borderGray">
					<p className="text-darkGrey">Password:</p>
					<p className="font-medium">{user?.residentials?.[0]?.password}</p>
				</div>
				<EditResidentialModal user={user} />
			</div>
		</div>
	);
};

export default ResidentialInfo;
