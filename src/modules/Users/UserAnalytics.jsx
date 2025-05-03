import React from "react";

const UserAnalytics = ({ user }) => {
	const analytics = user.analytics ?? {};
	const activity = user.activity ?? {};

	const regionNamesInEnglish = new Intl.DisplayNames(["en"], {
		type: "region",
	});

	const getCountryName = (code) => {
		try {
			return regionNamesInEnglish.of(activity.last_country);
		} catch (err) {
			return code;
		}
	};

	const userStats = [
		{
			label: "Last IP",
			value: activity.last_ip,
		},
		{
			label: "Register IP",
			value: activity.register_ip,
		},
		{
			label: "Last Country",
			value: activity?.last_country
				? getCountryName(activity.last_country)
				: "-",
		},
		{
			label: "Last visited page",
			value: analytics.last_page,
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
		<div className="bg-white rounded-lg p-4 flex flex-col gap-3">
			{userStats.map((stat) => (
				<div key={stat.label}>
					<p className="text-sm">{stat.label}</p>
					<div className="border border-borderGray p-4 mt-1.5 rounded-md">
						<p>{stat.value}</p>
					</div>
				</div>
			))}
		</div>
	);
};

export default UserAnalytics;
