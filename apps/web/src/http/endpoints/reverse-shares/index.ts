import type { AxiosRequestConfig } from "axios";

import apiInstance from "@/config/api";
import type {
  ActivateReverse分享Result,
  CheckReverse分享密码Body,
  CheckReverse分享密码Result,
  创建Reverse分享Body,
  创建Reverse分享Result,
  DeactivateReverse分享Result,
  删除Reverse分享Result,
  GetPresignedUrlBody,
  GetPresignedUrlResult,
  GetReverse分享For上传Params,
  GetReverse分享For上传Result,
  GetReverse分享Result,
  ListUserReverse分享sResult,
  RegisterFile上传Body,
  RegisterFile上传Params,
  RegisterFile上传Result,
  UpdateReverse分享Body,
  UpdateReverse分享FileBody,
  UpdateReverse分享FileResult,
  UpdateReverse分享密码Body,
  UpdateReverse分享密码Result,
  UpdateReverse分享Result,
} from "./types";

/**
 * 创建 a new reverse share
 * @summary 创建 Reverse 分享
 */
export const createReverse分享 = <TData = 创建Reverse分享Result>(
  createReverse分享Body: 创建Reverse分享Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/create`, createReverse分享Body, options);
};

/**
 * List all reverse shares created by the authenticated user
 * @summary List User's Reverse 分享s
 */
export const listUserReverse分享s = <TData = ListUserReverse分享sResult>(
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/reverse-shares/list`, options);
};

/**
 * Get a reverse share by ID
 * @summary Get Reverse 分享 Details
 */
export const getReverse分享 = <TData = GetReverse分享Result>(
  id: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/reverse-shares/details/${id}`, options);
};

/**
 * Update a reverse share
 * @summary Update Reverse 分享
 */
export const updateReverse分享 = <TData = UpdateReverse分享Result>(
  updateReverse分享Body: UpdateReverse分享Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/reverse-shares/update`, updateReverse分享Body, options);
};

/**
 * Update reverse share password
 * @summary Update Reverse 分享 密码
 */
export const updateReverse分享密码 = <TData = UpdateReverse分享密码Result>(
  id: string,
  updateReverse分享密码Body: UpdateReverse分享密码Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/reverse-shares/password/${id}`, updateReverse分享密码Body, options);
};

/**
 * 删除 a reverse share
 * @summary 删除 Reverse 分享
 */
export const deleteReverse分享 = <TData = 删除Reverse分享Result>(
  id: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.delete(`/api/reverse-shares/delete/${id}`, options);
};

/**
 * Get reverse share information for upload (public endpoint)
 * @summary Get Reverse 分享 for 上传 (公开)
 */
export const getReverse分享For上传 = <TData = GetReverse分享For上传Result>(
  id: string,
  params?: GetReverse分享For上传Params,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/reverse-shares/upload/${id}`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Get reverse share information for upload by alias (public endpoint)
 * @summary Get Reverse 分享 for 上传 by Alias (公开)
 */
export const getReverse分享For上传ByAlias = <TData = GetReverse分享For上传Result>(
  alias: string,
  params?: GetReverse分享For上传Params,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/reverse-shares/alias/${alias}/upload`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Get presigned URL for upload to reverse share (public endpoint)
 * @summary Get Presigned URL for File 上传 (公开)
 */
export const getPresignedUrlFor上传 = <TData = GetPresignedUrlResult>(
  id: string,
  getPresignedUrlBody: GetPresignedUrlBody,
  params?: RegisterFile上传Params,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/presigned-url/${id}`, getPresignedUrlBody, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Get presigned URL for upload to reverse share by alias (public endpoint)
 * @summary Get Presigned URL for File 上传 by Alias (公开)
 */
export const getPresignedUrlFor上传ByAlias = <TData = GetPresignedUrlResult>(
  alias: string,
  getPresignedUrlBody: GetPresignedUrlBody,
  params?: RegisterFile上传Params,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/alias/${alias}/presigned-url`, getPresignedUrlBody, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Register file upload completion (public endpoint)
 * @summary Register File 上传 Completion (公开)
 */
export const registerFile上传 = <TData = RegisterFile上传Result>(
  id: string,
  registerFile上传Body: RegisterFile上传Body,
  params?: RegisterFile上传Params,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/register-upload/${id}`, registerFile上传Body, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Register file upload completion by alias (public endpoint)
 * @summary Register File 上传 Completion by Alias (公开)
 */
export const registerFile上传ByAlias = <TData = RegisterFile上传Result>(
  alias: string,
  registerFile上传Body: RegisterFile上传Body,
  params?: RegisterFile上传Params,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/alias/${alias}/register-file`, registerFile上传Body, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Verify reverse share password (public endpoint)
 * @summary Verify Reverse 分享 密码 (公开)
 */
export const checkReverse分享密码 = <TData = CheckReverse分享密码Result>(
  id: string,
  checkReverse分享密码Body: CheckReverse分享密码Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/check-password/${id}`, checkReverse分享密码Body, options);
};

/**
 * 下载 file from reverse share
 * @summary 下载 File from Reverse 分享
 */
export const downloadReverse分享File = <TData = GetPresignedUrlResult>(
  fileId: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/reverse-shares/files/download/${fileId}`, options);
};

/**
 * 删除 file from reverse share
 * @summary 删除 File from Reverse 分享
 */
export const deleteReverse分享File = <TData = any>(fileId: string, options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.delete(`/api/reverse-shares/files/${fileId}`, options);
};

/**
 * 创建 or update reverse share alias
 * @summary 创建 or update reverse share alias
 */
export const createReverse分享Alias = <TData = any>(
  reverse分享Id: string,
  createAliasBody: { alias: string },
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/${reverse分享Id}/alias`, createAliasBody, options);
};

/**
 * Activate a reverse share
 * @summary Activate Reverse 分享
 */
export const activateReverse分享 = <TData = ActivateReverse分享Result>(
  id: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.patch(`/api/reverse-shares/activate/${id}`, undefined, options);
};

/**
 * Deactivate a reverse share
 * @summary Deactivate Reverse 分享
 */
export const deactivateReverse分享 = <TData = DeactivateReverse分享Result>(
  id: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.patch(`/api/reverse-shares/deactivate/${id}`, undefined, options);
};

/**
 * Update file from reverse share
 * @summary Update File from Reverse 分享
 */
export const updateReverse分享File = <TData = UpdateReverse分享FileResult>(
  fileId: string,
  updateReverse分享FileBody: UpdateReverse分享FileBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/reverse-shares/files/${fileId}`, updateReverse分享FileBody, options);
};

/**
 * 复制 file from reverse share to user files
 * @summary 复制 File from Reverse 分享 to User Files
 */
export const copyReverse分享FileToUserFiles = <TData = any>(
  fileId: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/files/${fileId}/copy`, undefined, options);
};

/**
 * 创建 a multipart upload for reverse share (public endpoint)
 * @summary 创建 Multipart 上传 for Reverse 分享 (公开)
 */
export const createMultipart上传ByAlias = <TData = any>(
  alias: string,
  body: { filename: string; extension: string },
  params?: { password?: string },
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/alias/${alias}/multipart/create`, body, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Get presigned URL for a multipart upload part for reverse share (public endpoint)
 * @summary Get Multipart Part URL for Reverse 分享 (公开)
 */
export const getMultipartPartUrlByAlias = <TData = any>(
  alias: string,
  params: { uploadId: string; object名称: string; partNumber: string; password?: string },
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/reverse-shares/alias/${alias}/multipart/part-url`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Complete a multipart upload for reverse share (public endpoint)
 * @summary Complete Multipart 上传 for Reverse 分享 (公开)
 */
export const completeMultipart上传ByAlias = <TData = any>(
  alias: string,
  body: { uploadId: string; object名称: string; parts: Array<{ PartNumber: number; ETag: string }> },
  params?: { password?: string },
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/alias/${alias}/multipart/complete`, body, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Abort a multipart upload for reverse share (public endpoint)
 * @summary Abort Multipart 上传 for Reverse 分享 (公开)
 */
export const abortMultipart上传ByAlias = <TData = any>(
  alias: string,
  body: { uploadId: string; object名称: string },
  params?: { password?: string },
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/reverse-shares/alias/${alias}/multipart/abort`, body, {
    ...options,
    params: { ...params, ...options?.params },
  });
};
