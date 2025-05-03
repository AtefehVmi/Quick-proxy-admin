import React from "react";

import ReferrerAnalyticsView from "@/modules/Traffics/ReferrerAnalyticsView";
import { getReferrerCodes, getSurveyAnswers } from "@/services/SSRApi";

export const metadata = {
	title: "Ad Code Analytic | Resi.gg Admin",
};

async function Traffics({ searchParams }) {
	const codes = await getReferrerCodes();
	const surveryAnswers = await getSurveyAnswers();

	return (
		<div className="">
			<ReferrerAnalyticsView
				codes={codes}
				answers={surveryAnswers}
				activeCode={searchParams.code}
			/>
		</div>
	);
}

export default Traffics;
