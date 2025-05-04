import React from "react";
import AdminIcon from "public/img/tickets/admin-profile.svg";
import UserIcon from "public/img/tickets/user-profile.svg";
import Link from "next/link";

interface ChatCardProps {
  message: any;
}

function ChatCard({ message }: ChatCardProps) {
  const isSystem = message.system_message === "True";

  return (
    <div
      className={`bg-black-2 ${
        isSystem
          ? "border-r-4 border-primary-400"
          : "border-r-4 border-grey-700"
      } p-5 rounded-10`}
    >
      <div className="flex justify-between">
        <div className="flex gap-4 items-center">
          {isSystem ? <AdminIcon /> : <UserIcon />}
          {isSystem ? (
            message.email
          ) : (
            <Link
              className="hover:underline"
              href={`/users/${message.user}/`}
              target="_blank"
            >
              {message.email}
            </Link>
          )}
        </div>
        <p className="text-grey-700 text-xs items-center">
          {new Date(message.created_at).toLocaleString()}
        </p>
      </div>
      <p className="mt-8 text-base text-grey-500">{message.message}</p>
    </div>
  );
}

export default ChatCard;
