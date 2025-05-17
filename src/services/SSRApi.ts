"use server";

import { headers } from "next/headers";
import { instance } from "./Api";

async function request(
  method: string,
  url: string,
  data: any = null,
  params: Record<string, any> = {},
  additionalHeaders: Record<string, string> = {}
) {
  const cookies = (await headers()).get("cookie") || "";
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
      (config as any).data = data;
    }
  }

  try {
    const { data } = await instance.request(config);
    return data;
  } catch (err: any) {
    console.log(err);
    if (err.response) {
      return { error: true, status: err.response.status };
    }
    return { error: true };
  }
}

async function get(url: string, ...args: any[]) {
  const cookies = (await headers()).get("cookie") || "";
  const config = Object.assign(
    {
      headers: { Cookie: cookies },
    },
    ...args
  );
  try {
    const resp = await instance.get(url, config);
    return resp.data;
  } catch (err: any) {
    console.log(err);
    if (err.response) {
      return { error: true, status: err.response.status };
    }
    return { error: true };
  }
}

async function post(url: string, data: any = {}) {
  const cookies = (await headers()).get("cookie") || "";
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

export async function getUsers(...args: any[]) {
  return await get(`/user/admin/users/`, ...args);
}

export async function getUser(id: string) {
  return await get(`/user/admin/users/${id}/`);
}

export async function getOrders(...args: any[]) {
  return await get(`/payment/admin/orders/`, ...args);
}

export async function getUserUsage(id: string, ...args: any[]) {
  return await get(`/core/admin/residential/${id}/usage`, ...args);
}

export async function getResidentialSales(...args: any[]) {
  return await get(`/payment/stats/plans/counts/`, ...args);
}

export async function getCoupons(...args: any[]) {
  return get("/payment/admin/coupons", ...args);
}

export async function getAnalytics(...args: any[]) {
  return await get("/payment/stats/", ...args);
}

export async function getProfitsBreakdown(...args: any[]) {
  return await get("/payment/stats/profits/", ...args);
}

export async function getUsersAnalytics(...args: any[]) {
  return await get("/user/admin/analytics/", ...args);
}

export async function getProfile() {
  const profile = await get("/user/profile/");
  if (!profile) {
    return undefined;
  }
  return profile;
}

export async function getTickets(...args: any[]) {
  return await get("/ticket/admin/tickets/", ...args);
}

export async function getTicketStats(...args: any[]) {
  return await get("/ticket/admin/stats/", ...args);
}

export async function getTicket(id: string) {
  return await get(`/ticket/admin/tickets/${id}/`);
}

export async function getProducts(...args: any[]) {
  return await get("/core/admin/products/", ...args);
}

export async function getAllSales(span: string) {
  return await get(`/payment/admin/stats/sales/?span=${span}`);
}

export async function getAllUsers(span: string) {
  return await get(`/user/admin/stats/users/?span=${span}`);
}

export async function getReferrerCodes(...args: any[]) {
  return await get("/core/admin/code-analytics/", ...args);
}

export async function getSurveyAnswers(...args: any[]) {
  return await get("/core/admin/survey-analytics/", ...args);
}

export async function getCodeAnalytics(code: string) {
  return await post("/core/admin/code-analytics/", {
    cpc_referrer: code,
  });
}

export async function getSuveryAnalytics(code: string) {
  return await post("/core/admin/survey-analytics/", {
    answer: code,
  });
}
