import Image from "next/image";
import React from "react";
import doughnutIcon from "/public/img/common/doughnut.svg";
import editIcon from "/public/img/common/blue-edit.svg";
import EditAmountModal from "./EditAmountModal";

function UserData({ user }) {
	return (
		<div className="py-5 px-5 max-w-full bg-white rounded-10 border-borderGray border flex lg:flex-row flex-col gap-5 items-center lg:items-center lg:justify-between">
			<div className="flex gap-16">
				<div className="flex gap-5">
					<Image src={doughnutIcon} alt="" width={50} height={50} />
					<div className="flex flex-col gap-2">
						<p className="text-primaryBlue text-28 font-medium leading-12">
							{user?.residential_usage?.usedTraffic
								? +parseFloat(user?.residential_usage?.usedTraffic).toFixed(2)
								: 0}{" "}
							<span className="text-sm">GB</span>
						</p>
						<p className="text-sm">Total Used</p>
					</div>
				</div>
				<div className="flex flex-col gap-2 lg:pl-2 pl-16">
					<p className="text-primaryBlue text-28 font-medium leading-12">
						{user?.residential_usage?.availableTraffic
							? +parseFloat(user?.residential_usage?.availableTraffic).toFixed(
									2
							  )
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
}

export default UserData;
