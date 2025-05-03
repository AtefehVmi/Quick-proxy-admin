"use client";
import React from "react";
import UserIcon from "public/img/navbar/user.svg";
import NotificationIcon from "public/icons/cowbell.svg";

const Profile = () => {
  return (
    <div className="flex gap-5 items-center">
      <NotificationIcon />
      <UserIcon />
    </div>
  );
};

export default Profile;
