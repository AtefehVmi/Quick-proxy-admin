import React from "react";
import InfoIcon from "public/img/common/info.svg";
import Image from "next/image";
function ClosedAlert() {
  return (
    <div className="flex bg-labelOrange/10 p-4 rounded-10 border border-borderGray text-primaryOrange gap-2.5">
      <InfoIcon />
      <p className="text-base">This ticket has been closed.</p>
    </div>
  );
}

export default ClosedAlert;
