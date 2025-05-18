import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { isServer } from "@/utils/isServer";
import axios, { AxiosRequestConfig } from "axios";
import { toast } from "react-toastify";
import { Coupon } from "./models";
import { supabase } from "./supabaseClient";

const baseURL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const instance = axios.create({
  baseURL: `${baseURL}/rest/v1/`,
  headers: {
    "Content-Type": "application/json",
    apikey: apiKey,
  },
});

instance.interceptors.request.use(
  async (config) => {
    if (!isServer()) {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const token = session?.access_token;

      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      } else {
        config.headers["Authorization"] = `Bearer ${apiKey}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

instance.interceptors.response.use(
  function (response) {
    return response.data;
  },
  function (error) {
    if (!isServer()) {
      if (error.response?.status === 401) {
        location.replace("/sign-in");
      }
      if (error.response?.status === 500) {
        toast.error("Something unexpected happened");
      }
    }

    error.appError = createAppErrorMessage(error);
    return Promise.reject(error);
  }
);

// Coupon
export async function getCoupons(params?: Record<string, any>): Promise<any> {
  return await instance.get("coupons", { params });
}

export async function createCoupon(payload: {
  code?: string;
  discount?: number;
  discount_type?: string;
  quantity: number;
  starts_at: string;
  expires_at: string;
}): Promise<any> {
  return await instance.post("coupons", payload);
}

export async function editCoupon(
  id: string,
  payload: {
    code?: string;
    discount?: number;
    discount_type?: string;
    quantity: number;
    starts_at: string;
    expires_at: string;
  }
): Promise<any> {
  return await instance.patch(`coupons?id=eq.${id}`, payload);
}

export async function deleteCoupon(): Promise<any> {
  return await instance.delete("coupons");
}

// Orders
export async function getOrders(params?: Record<string, any>): Promise<any> {
  return await instance.get("orders", { params });
}

// Analytics
export async function getSold(): Promise<any> {
  return await instance.get("analytics_sold");
}

export async function getSignUps(): Promise<any> {
  return await instance.get("analytics_signups");
}

export async function getDeposits(): Promise<any> {
  return await instance.get("analytics_deposits");
}

export async function getTotalUsers(): Promise<any> {
  return await instance.get("metrics");
}

// Account
export async function getAccount(id: string): Promise<any> {
  return await instance.get(`accounts?user_id=eq.${id}`);
}

export async function getAccounts(params?: Record<string, any>): Promise<any> {
  return await instance.get(`accounts`, { params });
}

export async function deleteUser(id: any) {
  const { data } = await instance.delete(`accounts?user_id=eq.${id}`);
  return data;
}

export async function logout() {
  const { data } = await instance.post(`user/logout/`);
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
export async function getUser(id: any) {
  const { data } = await instance.get(`/user/admin/users/${id}/`);
  return data;
}

// export async function deleteUser(id: any) {
//   const { data } = await instance.delete(`/user/admin/users/${id}/`);
//   return data;
// }

export async function updateUser(id: any, payload: any) {
  const { data } = await instance.patch(`/user/admin/users/${id}/`, payload);
  return data;
}
export async function updateProduct(id: any, payload: any) {
  const { data } = await instance.patch(`/core/admin/products/${id}/`, payload);
  return data;
}

export async function getTickets(config: AxiosRequestConfig<any> | undefined) {
  const { data } = await instance.get("/ticket/admin/tickets/", config);
  return data;
}
export async function getTicket(id: any) {
  const { data } = await instance.get(`/ticket/admin/tickets/${id}/`);
  return data;
}

export async function patchTicket(id: any, payload: any) {
  const { data } = await instance.patch(
    `/ticket/admin/tickets/${id}/`,
    payload
  );
  return data;
}

export async function createMessage(payload: any) {
  const { data } = await instance.post(
    `/ticket/admin/tickets/message/`,
    payload
  );
  return data;
}

export async function updatePlan(id: any, newData: any) {
  const { data } = await instance.patch(`/core/admin/plans/${id}/`, newData);
  return data;
}

export async function salesChart(span: any) {
  const { data } = await instance.get(`/payment/stats/sales/?span=${span}`);
  return data;
}
export async function plansChart(span: any) {
  const { data } = await instance.get(`/payment/stats/plans/?span=${span}`);
  return data;
}

export async function createCoupons() {
  return instance
    .post("/payment/admin/coupons/", ...arguments)
    .then((res) => res.data);
}

export async function usersChart(span: any) {
  const { data } = await instance.get(`/payment/stats/users/?span=${span}`);
  return data;
}
export async function getAnalytics() {
  const { data } = await instance.get(`/payment/stats/`);
  return data;
}

export async function getCodeAnalytics(code: any) {
  const { data } = await instance.post("/core/admin/code-analytics/", {
    cpc_referrer: code,
  });
  return data;
}

export async function getSurveyAnalytics(code: any) {
  const { data } = await instance.post("/core/admin/survey-analytics/", {
    answer: code,
  });
  return data;
}
