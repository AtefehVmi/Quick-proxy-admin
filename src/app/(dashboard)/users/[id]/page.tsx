// app/users/[id]/page.tsx
"use client";

import React from "react";
import UserDetailsPanel from "@/modules/Users/UserDetailsPanel";
import { useParams, useSearchParams } from "next/navigation";

export default function UserPage() {
  const params = useParams();
  const searchParamsObj = useSearchParams();

  const id = params?.id as string;
  const searchParams: { [key: string]: string | string[] | undefined } = {};

  searchParamsObj.forEach((value, key) => {
    searchParams[key] = value;
  });

  return <UserDetailsPanel userId={id!} searchParams={searchParams} />;
}
