import InputText from "@/components/InputText";
import React from "react";

type Analytics = {
  last_page?: string;
  referrer_url?: string;
  referred_survey?: string;
};

type Activity = {
  last_ip?: string;
  register_ip?: string;
  last_country?: string;
};

type User = {
  analytics?: Analytics;
  activity?: Activity;
  cpc_referrer?: string;
};

type Props = {
  user: User;
};

const UserAnalytics: React.FC<Props> = ({ user }) => {
  const analytics = user.analytics ?? {};
  const activity = user.activity ?? {};

  const regionNamesInEnglish = new Intl.DisplayNames(["en"], {
    type: "region",
  });

  const getCountryName = (code?: string) => {
    try {
      return code ? regionNamesInEnglish.of(code) : code;
    } catch (err) {
      return code;
    }
  };

  const userStats = [
    {
      label: "Last IP",
      value: activity.last_ip ?? "-",
    },
    {
      label: "Register IP",
      value: activity.register_ip ?? "-",
    },
    {
      label: "Last Country",
      value: activity?.last_country
        ? getCountryName(activity.last_country)
        : "-",
    },
    {
      label: "Last visited page",
      value: analytics.last_page ?? "-",
    },
    {
      label: "CPC Referrer",
      value: user.cpc_referrer ?? "-",
    },
    {
      label: "Referrer URL",
      value: analytics.referrer_url ?? "-",
    },
    {
      label: "Survery Answer",
      value: analytics.referred_survey ?? "-",
    },
  ];

  return (
    <div className="bg-black-2 p-4 flex flex-col gap-6.5">
      {userStats.map((stat) => (
        <InputText
          labelBg="bg-black-2"
          label={stat.label}
          key={stat.label}
          value={stat.value}
        />
      ))}
    </div>
  );
};

export default UserAnalytics;
