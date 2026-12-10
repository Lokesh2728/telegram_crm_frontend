
import axios from "axios";
import type { ApiResponse } from "../types/api";

const API_BASE_URL = (import.meta as ImportMeta & {
  env: { PROD: boolean };
}).env.PROD
  ? "https://telegram-crm-backend-pxrp.onrender.com/api/v1"
  : "/api/v1";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 45000,
});

// Response unwrapper & error handler
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorData = error.response?.data;

    if (errorData?.error_code === "FLOOD_WAIT") {
      window.dispatchEvent(
        new CustomEvent("telegram_flood_wait", {
          detail: { message: errorData.message },
        })
      );
    }

    return Promise.reject(error);
  }
);

export async function fetchApi<T>(
  url: string,
  options?: any
): Promise<T> {
  const resp = await apiClient.get<ApiResponse<T>>(url, options);
  return resp.data.data;
}

export async function postApi<T>(
  url: string,
  data?: any,
  options?: any
): Promise<T> {
  const resp = await apiClient.post<ApiResponse<T>>(url, data, options);
  return resp.data.data;
}

export async function patchApi<T>(
  url: string,
  data?: any,
  options?: any
): Promise<T> {
  const resp = await apiClient.patch<ApiResponse<T>>(url, data, options);
  return resp.data.data;
}

export async function deleteApi<T>(
  url: string,
  options?: any
): Promise<T> {
  const resp = await apiClient.delete<ApiResponse<T>>(url, options);
  return resp.data.data;
}
