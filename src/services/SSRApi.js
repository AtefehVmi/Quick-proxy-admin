import { headers } from "next/headers";
import { instance } from "./Api";

async function request(
	method,
	url,
	data = null,
	params = {},
	additionalHeaders = {}
) {
	const cookies = headers().get("cookie") || "";
	const config = {
		method: method,
		url: url,
		headers: { Cookie: cookies, ...additionalHeaders },
		params: params,
	};

	if (data) {
		if (method === "GET") {
			config.params = data;
		} else {
			config.data = data;
		}
	}

	try {
		const { data } = await instance.request(config);
		return data;
	} catch (err) {
		console.log(err);
		if (err.response) {
			return { error: true, status: err.response.status };
		}
		return { error: true };
	}
}

async function get(url) {
	const cookies = headers().get("cookie") || "";
	const args = Array.prototype.slice.call(arguments, 1);
	const config = Object.assign(
		{
			headers: { Cookie: cookies },
		},
		...args
	);
	try {
		const resp = await instance.get(url, config);
		return resp.data;
	} catch (err) {
		console.log(err);
		if (err.response) {
			return { error: true, status: err.response.status };
		}
		return { error: true };
	}
}

async function post(url, data = {}) {
	const cookies = headers().get("cookie") || "";
	try {
		const resp = await instance.post(url, data, {
			headers: { Cookie: cookies },
		});
		return resp.data;
	} catch (err) {
		console.log(err);
		return { error: true };
	}
}

export async function getUsers(page) {
	return await get(`/user/admin/users/`, ...arguments);
}

export async function getUser(id) {
	return await get(`/user/admin/users/${id}/`);
}

export async function getOrders() {
	return await get(`/payment/admin/orders/`, ...arguments);
}

export async function getUserUsage(id) {
	return await get(`/core/admin/residential/${id}/usage`, ...arguments);
}

export async function getResidentialSales() {
	return await get(`/payment/stats/plans/counts/`, ...arguments);
}

export async function getCoupons() {
	return get("/payment/admin/coupons", ...arguments);
}

export async function getAnalytics() {
	return await get("/payment/stats/");
}

export async function getProfitsBreakdown() {
	return await get("/payment/stats/profits/", ...arguments);
}

export async function getUsersAnalytics() {
	return await get("/user/admin/analytics/");
}

export async function getProfile() {
	const profile = await get("/user/profile/");
	if (!profile) {
		return undefined;
	}
}

export async function getTickets() {
	return await get("/ticket/admin/tickets/", ...arguments);
}

export async function getTicketStats() {
	return await get("/ticket/admin/stats/");
}

export async function getTicket(id) {
	return await get(`/ticket/admin/tickets/${id}/`);
}

export async function getProducts() {
	return await get("/core/admin/products/");
}

export async function getAllSales(span) {
	return await get(`/payment/admin/stats/sales/?span=${span}`);
}

export async function getAllUsers(span) {
	return await get(`/user/admin/stats/users/?span=${span}`);
}

export async function getReferrerCodes() {
	return await get("/core/admin/code-analytics/");
}

export async function getSurveyAnswers() {
	return await get("/core/admin/survey-analytics/");
}

export async function getCodeAnalytics(code) {
	return await post("/core/admin/code-analytics/", {
		cpc_referrer: code,
	});
}

export async function getSuveryAnalytics(code) {
	return await post("/core/admin/survey-analytics/", {
		answer: code,
	});
}
