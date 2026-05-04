import type { AxiosRequestConfig } from "axios";

import apiInstance from "@/config/api";
import type {
  CheckHealthResult,
  Check上传AllowedParams,
  Check上传AllowedResult,
  GetAppInfoResult,
  GetDiskSpaceResult,
  GetSystemInfoResult,
  移除LogoResult,
  上传LogoBody,
  上传LogoResult,
} from "./types";

/**
 * Get application base information
 * @summary Get application base information
 */
export const getAppInfo = <TData = GetAppInfoResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/app/info`, options);
};

/**
 * Get system information including storage provider
 * @summary Get system information
 */
export const getSystemInfo = <TData = GetSystemInfoResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/app/system-info`, options);
};

/**
 * 上传 a new app logo (admin only)
 * @summary 上传 app logo
 */
export const uploadLogo = <TData = 上传LogoResult>(
  uploadLogoBody: 上传LogoBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  const formData = new FormData();

  if (uploadLogoBody.file !== undefined) {
    formData.append("file", uploadLogoBody.file as Blob);
  }

  return apiInstance.post(`/api/app/upload-logo`, formData, {
    ...options,
    headers: {
      ...options?.headers,
      "Content-Type": "multipart/form-data",
    },
  });
};

/**
 * 移除 the current app logo (admin only)
 * @summary 移除 app logo
 */
export const removeLogo = <TData = 移除LogoResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.delete(`/api/app/remove-logo`, options);
};

/**
 * Returns the health status of the API
 * @summary Check API Health
 */
export const checkHealth = <TData = CheckHealthResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/app/health`, options);
};

/**
 * Get server disk space information
 * @summary Get server disk space information
 */
export const getDiskSpace = <TData = GetDiskSpaceResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/app/disk-space`, options);
};

/**
 * Check if file upload is allowed based on available space (fileSize in bytes)
 * @summary Check if file upload is allowed
 */
export const check上传Allowed = <TData = Check上传AllowedResult>(
  params: Check上传AllowedParams,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/app/check-upload`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

export type TestSmtpConnectionResult = { success: boolean; message: string };

export interface TestSmtpConnectionBody {
  smtpConfig?: {
    smtpEnabled: string;
    smtpHost: string;
    smtpPort: string;
    smtpUser: string;
    smtpPass: string;
    smtpSecure: string;
    smtpNoAuth: string;
    smtpTrustSelfSigned: string;
  };
}

export const testSmtpConnection = (
  body?: TestSmtpConnectionBody,
  options?: AxiosRequestConfig
): Promise<{ data: TestSmtpConnectionResult }> => {
  return apiInstance.post(`/api/app/test-smtp`, body || {}, options);
};
