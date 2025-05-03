import axios from "axios";
import { redirect } from "next/navigation";

// var url = "https://demo-api.resi.gg/api";
var url = "https://resi.gg/api";
let token;
if (process.env.NODE_ENV === "development") {
	// url = "http://localhost:8000/api";
	token = process.env.NEXT_PUBLIC_TOKEN;
}
export const baseUrl = url;
export const instance = axios.create({
	baseURL: baseUrl,
	withCredentials: true,
});

if (process.env.NODE_ENV === "development") {
	instance.defaults.headers["Authorization"] = `Token ${token}`;
}
instance.defaults.headers["X-CSRFToken"] = "csrf";

// instance.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     if (error.response) {
//       if (error.response.status === 403) {
//       }

//       return Promise.reject(error.response);
//     }
//     return Promise.reject(error);
//   }
// );

export async function login(email, password, token) {
	const { data } = await instance.post(`/user/login/`, {
		email,
		password,
		token,
	});
	return data;
}

export async function logout() {
	const { data } = await instance.post(`/user/logout/`);
	return data;
}

export async function getOrders(page = 1, pageSize = 20) {
	const { data } = await instance.get("/payment/admin/orders/", {
		params: {
			page,
			pageSize,
		},
	});
	return data;
}

export async function getGoogleLoginUrl() {
	const { data } = await instance.get(`/user/oauth2/register/`);
	return data;
}

export async function getUsers(page = 1, pageSize = 20) {
	const { data } = await instance.get("/user/admin/users/", {
		params: {
			page,
			pageSize,
		},
	});
	return data;
}
export async function getUser(id) {
	const { data } = await instance.get(`/user/admin/users/${id}/`);
	return data;
}

export async function deleteUser(id) {
	const { data } = await instance.delete(`/user/admin/users/${id}/`);
	return data;
}

export async function updateUser(id, payload) {
	const { data } = await instance.patch(`/user/admin/users/${id}/`, payload);
	return data;
}
export async function updateProduct(id, payload) {
	const { data } = await instance.patch(`/core/admin/products/${id}/`, payload);
	return data;
}

export async function getTickets(config) {
	const { data } = await instance.get("/ticket/admin/tickets/", config);
	return data;
}
export async function getTicket(id) {
	const { data } = await instance.get(`/ticket/admin/tickets/${id}/`);
	return data;
}

export async function patchTicket(id, payload) {
	const { data } = await instance.patch(
		`/ticket/admin/tickets/${id}/`,
		payload
	);
	return data;
}

export async function createMessage(payload) {
	const { data } = await instance.post(
		`/ticket/admin/tickets/message/`,
		payload
	);
	return data;
}
export async function getProducts() {
	const { data } = await instance.get("/core/admin/products/");
	return data;
}

export async function updatePlan(id, newData) {
	const { data } = await instance.patch(`/core/admin/plans/${id}/`, newData);
	return data;
}

export async function salesChart(span) {
	const { data } = await instance.get(`/payment/stats/sales/?span=${span}`);
	return data;
}
export async function plansChart(span) {
	const { data } = await instance.get(`/payment/stats/plans/?span=${span}`);
	return data;
}

export async function createCoupons() {
	return instance
		.post("/payment/admin/coupons/", ...arguments)
		.then((res) => res.data);
}

export async function editCoupon(id, data) {
	return instance
		.patch(`/payment/admin/coupons/${id}/`, data)
		.then((res) => res.data);
}

export async function usersChart(span) {
	const { data } = await instance.get(`/payment/stats/users/?span=${span}`);
	return data;
}
export async function getAnalytics() {
	const { data } = await instance.get(`/payment/stats/`);
	return data;
}

export async function getCodeAnalytics(code) {
	const { data } = await instance.post("/core/admin/code-analytics/", {
		cpc_referrer: code,
	});
	return data;
}

export async function getSurveyAnalytics(code) {
	const { data } = await instance.post("/core/admin/survey-analytics/", {
		answer: code,
	});
	return data;
}
