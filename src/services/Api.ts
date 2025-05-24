import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { isServer } from "@/utils/isServer";
import axios, { AxiosRequestConfig } from "axios";
import { toast } from "react-toastify";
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

export async function banUser(payload: { banned_until: string }, id: string) {
  return await instance.patch(`accounts?user_id=eq.${id}`, payload);
}

export async function getProducts(): Promise<any> {
  return await instance.get(`pricing`);
}

export async function updateProducts(payload: any) {
  return await instance.patch(`pricing`, payload);
}
