import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { isServer } from "@/utils/isServer";
import axios from "axios";
import { toast } from "react-toastify";

export const customInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASEURL,
  headers: {
    "Content-Type": "application/json",
  },
});

customInstance.interceptors.request.use(
  async (config) => {
    if (isServer()) {
      const cookies = await import("next/headers");
      const headers = await cookies.headers();
      const cookie = headers.get("cookie");
      if (cookie) {
        config.headers["Cookie"] = cookie;
      }
    } else {
      const token = localStorage.getItem("accessToken");
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

customInstance.interceptors.response.use(
  function (response) {
    return response.data;
  },
  function (error) {
    if (!isServer()) {
      if (error.response?.status === 401) {
        localStorage.removeItem("accessToken");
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

export async function getProducts() {
  const { data } = await customInstance.get(`pricing`);
  return data;
}

export async function CreateOrder(payload: {
  type: string;
  product?: number;
  plan?: number;
  location?: number;
  quantity?: number;
  port?: string;
  amount?: number;
  provider?: string;
  coupon?: string;
}): Promise<any> {
  const { data } = await customInstance.post("orders", payload);
  return data;
}

export async function getUserDetails(id: number) {
  const { data } = await customInstance.get(`subusers/${id}`);
  return data;
}

export async function getAccountDetails() {
  return await customInstance.get("admin/account");
}

export async function TopupBalance(payload: {
  amount: number;
  user_id: string;
}) {
  return await customInstance.post("admin/top-up-balance", { payload });
}

export async function banUser(payload: { user_id: string[] }) {
  return await customInstance.post("admin/ban", payload);
}

export async function unBanUser(payload: { user_id: string[] }) {
  return await customInstance.post("admin/unban", payload);
}

export async function TopupBandwidth(payload: {
  quantity: number;
  user_id: string;
}) {
  return await customInstance.post("admin/top-up-bandwidth", payload);
}
