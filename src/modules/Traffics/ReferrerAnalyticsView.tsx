"use client";

import TotalRegisterChart from "@/modules/Traffics/Chart/TotalRegisterChart";
import TotalSalesChart from "@/modules/Traffics/Chart/TotalSalesChart";
import TotalUsersIcon from "public/img/dashboard/total-users.svg";
import TotalIncomIcon from "public/img/dashboard/total-income.svg";
import OverviewCard from "@/modules/Dashboard/OverviewCard";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import useFetch from "@/hooks/useFetch";
import {
  getCodeAnalytics,
  getDeposits,
  getSignUps,
  getSurveyAnalytics,
} from "@/services/Api";
import Autocomplete from "@/components/Autocomplete";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

type ReferrerAnalyticsViewProps = {
  codes: string[];
  answers: string[];
  activeCode?: string;
};

const ReferrerAnalyticsView = ({
  codes = [],
  answers = [],
  activeCode = "",
}: ReferrerAnalyticsViewProps) => {
  const [code, setCode] = useState(activeCode);
  const [data, setData] = useState<any>([]);
  const [type, setType] = useState<"referrer" | "survey">("referrer");
  const { data: codeData, fetch } = useFetch(getCodeAnalytics, false);
  const { data: answersData, fetch: fetchAnswers } = useFetch(
    getSurveyAnalytics,
    false
  );
  const router = useRouter();

  const types: ("referrer" | "survey")[] = ["referrer", "survey"];

  const { data: deposits } = useQuery({
    queryKey: QUERY_KEYS.DEPOSITS,
    queryFn: () => getDeposits(),
  });

  const totalDeposits = deposits?.reduce(
    (acc: number, cur: { total_change: number }) => acc + cur.total_change,
    0
  );

  const { data: signups } = useQuery({
    queryKey: QUERY_KEYS.SIGN_UPS,
    queryFn: () => getSignUps(),
  });

  const totalSignups = signups?.reduce(
    (acc: number, cur: { total_change: number }) => acc + cur.total_change,
    0
  );

  useEffect(() => {
    setCode("");
  }, [type]);

  useEffect(() => {
    if (code) {
      router.push(`?code=${code}`);
      if (type === "referrer") {
        fetch(code);
      } else {
        fetchAnswers(code);
      }
    }
  }, [code, type, fetch, fetchAnswers, router]);

  useEffect(() => {
    if (type === "referrer") {
      setData(codeData);
    } else {
      setData(answersData);
    }
  }, [answersData, codeData, type]);

  const overviews = [
    {
      title: "Total Registers",
      icon: TotalUsersIcon,
      amount: totalSignups ?? 0,
    },
    {
      title: "Total Deposits",
      icon: TotalIncomIcon,
      amount: `$${totalDeposits ?? 0}`,
    },
  ];

  const options = codes.map((code) => ({ value: code, label: code }));
  const answersOptions = answers.map((answer) => ({
    value: answer,
    label: answer,
  }));

  return (
    <div className="w-full px-2.5 md:px-5 flex-col gap-5 my-5">
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-12 bg-black-2 flex flex-col p-5 gap-4">
          <div>
            <p className="text-18 font-medium text-blackText pb-1.5">
              Detailed Analytics Overview
            </p>
            <p className="text-sm text-grey-600">
              Type the code here, or select one from the list of available
              codes. You can use regex, for example: &quot;gads.*&quot; will
              fetch all codes starting with &quot;gads&quot;.
              <br />
              Select the type from below, &quot;Survey&quot; will search in user
              survey answer, &quot;Referrer&quot; will search in CPC Referrer
              values.
            </p>
          </div>
          <div className="flex w-min border rounded-md">
            {types.map((name) => (
              <button
                key={name}
                onClick={() => setType(name)}
                className={cn(
                  "py-2 px-3 odd:border-r",
                  type === name && "bg-primaryBlue/5"
                )}
              >
                <span className="text-primaryBlue text-sm capitalize">
                  {name}
                </span>
              </button>
            ))}
          </div>
          <Autocomplete
            options={type === "referrer" ? options : answersOptions}
            placeholder={"Select an option"}
            onChange={({ value }) => setCode(value)}
            value={code}
          />
        </div>
        <div className="col-span-12 flex md:flex-row flex-col gap-5">
          {overviews.map((item, index) => (
            <OverviewCard value={item} key={index} />
          ))}
        </div>
        <div className="col-span-12 flex gap-5 xl:flex-row flex-col">
          <TotalRegisterChart data={signups ?? []} />
          <TotalSalesChart data={deposits ?? []} />
        </div>
      </div>
    </div>
  );
};

export default ReferrerAnalyticsView;
