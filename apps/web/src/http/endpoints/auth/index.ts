import type { AxiosRequestConfig } from "axios";

import apiInstance from "@/config/api";
import type {
  AuthProvider,
  创建ProviderResult,
  删除ProviderResult,
  GetAllProvidersResult,
  GetCurrentUserResult,
  GetEnabledProvidersResult,
  登录Body,
  登录Result,
  LogoutResult,
  NewProvider,
  OIDCConfigResult,
  Request密码ResetBody,
  Request密码ResetResult,
  Reset密码Body,
  Reset密码Result,
  UpdateProviderResult,
  UpdateProvidersOrderBody,
  UpdateProvidersOrderResult,
} from "./types";

export const login = <TData = 登录Result>(loginBody: 登录Body, options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.post(`/api/auth/login`, loginBody, options);
};

export const logout = <TData = LogoutResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.post(`/api/auth/logout`, undefined, options);
};

export const request密码Reset = <TData = Request密码ResetResult>(
  request密码ResetBody: Request密码ResetBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/auth/forgot-password`, request密码ResetBody, options);
};

export const reset密码 = <TData = Reset密码Result>(
  reset密码Body: Reset密码Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/auth/reset-password`, reset密码Body, options);
};

export const getCurrentUser = <TData = GetCurrentUserResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/auth/me`, options);
};

export const getOIDCConfig = <TData = OIDCConfigResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/auth/oidc/config`, options);
};

export const initiateOIDC登录 = (state?: string, redirectUri?: string): string => {
  const params = new URL搜索Params();
  if (state) params.append("state", state);
  if (redirectUri) params.append("redirect_uri", redirectUri);

  const queryString = params.toString();
  return `/api/auth/oidc/authorize${queryString ? `?${queryString}` : ""}`;
};

export const getEnabledProviders = <TData = GetEnabledProvidersResult>(
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/auth/providers`, options);
};

export const getAllProviders = <TData = GetAllProvidersResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/auth/providers/all`, options);
};

export const createProvider = <TData = 创建ProviderResult>(
  newProvider: NewProvider,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/auth/providers`, newProvider, options);
};

export const updateProvider = <TData = UpdateProviderResult>(
  id: string,
  updates: Partial<AuthProvider>,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/auth/providers/manage/${id}`, updates, options);
};

export const deleteProvider = <TData = 删除ProviderResult>(
  id: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.delete(`/api/auth/providers/manage/${id}`, options);
};

export const updateProvidersOrder = <TData = UpdateProvidersOrderResult>(
  updateProvidersOrderBody: UpdateProvidersOrderBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/auth/providers/order`, updateProvidersOrderBody, options);
};

export const getAuthConfig = <TData = { passwordAuthEnabled: boolean }>(
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/auth/config`, options);
};
