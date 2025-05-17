import React from "react";
import UserDetailsPanel from "@/modules/Users/UserDetailsPanel";

export const metadata = {
  title: "User Details | FastProxy.gg Admin",
};

export default async function User({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { id } = await params;
  return <UserDetailsPanel userId={id} searchParams={searchParams} />;
}
