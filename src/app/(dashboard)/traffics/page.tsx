import React from "react";

import ReferrerAnalyticsView from "@/modules/Traffics/ReferrerAnalyticsView";
import { getReferrerCodes, getSurveyAnswers } from "@/services/SSRApi";

export const metadata = {
  title: "Ad Code Analytic | FastProxy.gg Admin",
};

type TrafficsProps = {
  searchParams: { code?: string };
};

async function Traffics({ searchParams }: TrafficsProps) {
  const codes = await getReferrerCodes();
  const surveyAnswers = await getSurveyAnswers();

  const codeList: string[] = Array.isArray(codes)
    ? codes
    : Object.keys(codes ?? {});
  const answersList: string[] = Array.isArray(surveyAnswers)
    ? surveyAnswers
    : Object.keys(surveyAnswers ?? {});

  return (
    <div className="">
      <ReferrerAnalyticsView
        codes={codeList}
        answers={answersList}
        activeCode={searchParams.code}
      />
    </div>
  );
}

export default Traffics;
