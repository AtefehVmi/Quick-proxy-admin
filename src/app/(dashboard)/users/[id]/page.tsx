"use client";

import React from "react";
import UserDetailsPanel from "@/modules/Users/UserDetailsPanel";
import { useParams } from "next/navigation";

export default function UserPage() {
  const params = useParams();

  const id = params?.id as string;

  return <UserDetailsPanel userId={id!} />;
}
