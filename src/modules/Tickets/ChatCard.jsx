import React from "react";
import adminIcon from "/public/img/tickets/admin-profile.svg";
import userIcon from "/public/img/tickets/user-profile.svg";
import Image from "next/image";
import Link from "next/link";

function ChatCard({ message }) {
  const isSystem = message?.system_message === "True";
  return (
    <div
      className={`bg-white border ${
        isSystem
          ? "border-r-4 border-r-primaryBlue "
          : "border-r-4 border-r-darkGreyIcon"
      } p-5 rounded-10`}
    >
      <div className="flex justify-between">
        <div className="flex gap-4 items-center">
          <Image alt="" src={isSystem ? adminIcon : userIcon} />
          {
            isSystem ?
              message?.email :
              <Link
                className="hover:underline"
                href={`/users/${message?.user}/`}
                target={"_blank"}
              >
                {message?.email}
              </Link>
          }
        </div>
        <p className="text-darkGrey text-15 items-center">
          {new Date(message.created_at).toLocaleString()}
        </p>
      </div>
      <p className="mt-8 text-base">{message.message}</p>
    </div>
  );
}

export default ChatCard;
