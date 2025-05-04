import CpcReferrerChart from "@/modules/Analytics/CpcReferrerChart";
import LastPageChart from "@/modules/Analytics/LastPageChart";
import ReferrerUrlChart from "@/modules/Analytics/ReferrerUrlChart";
import SurveyChart from "@/modules/Analytics/SurveyChart";
import { getUsersAnalytics } from "@/services/SSRApi";
import React from "react";

export const metadata = {
  title: "Analytics | FastProxy.gg Admin",
};

const AnalyticsPage = async () => {
  const analytics = await getUsersAnalytics();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 p-5 gap-5">
      <div className="col-span-1">
        <SurveyChart data={analytics.survey ?? ""} />
      </div>
      <div className="col-span-1">
        <ReferrerUrlChart data={analytics.referrer ?? ""} />
      </div>
      <div className="col-span-1">
        <CpcReferrerChart data={analytics.cpc ?? ""} />
      </div>
      <div className="col-span-1">
        <LastPageChart data={analytics.last_page ?? ""} />
      </div>
    </div>
  );
};

export default AnalyticsPage;
