import type { AxiosRequestConfig } from "axios";

import apiInstance from "@/config/api";
import type {
  AbortMultipart上传Body,
  AbortMultipart上传Result,
  CheckFileBody,
  CheckFileResult,
  CompleteMultipart上传Body,
  CompleteMultipart上传Result,
  创建Multipart上传Body,
  创建Multipart上传Result,
  删除FileResult,
  Get下载UrlResult,
  GetMultipartPartUrlParams,
  GetMultipartPartUrlResult,
  GetPresignedUrlParams,
  GetPresignedUrlResult,
  ListFilesResult,
  MoveFileBody,
  MoveFileResult,
  RegisterFileBody,
  RegisterFileResult,
  UpdateFileBody,
  UpdateFileResult,
} from "./types";

/**
 * Generates a pre-signed URL for direct upload to S3-compatible storage
 * @summary Get Presigned URL for File
 */
export const getFilePresignedUrl = <TData = GetPresignedUrlResult>(
  params: GetPresignedUrlParams,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/files/presigned-url`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Checks if the file meets constraints like MAX_FILESIZE
 * @summary Check file for constraints
 */
export const checkFile = <TData = CheckFileResult>(
  CheckFileBody: CheckFileBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/files/check`, CheckFileBody, options);
};

/**
 * Registers file metadata in the database
 * @summary Register File Metadata
 */
export const registerFile = <TData = RegisterFileResult>(
  registerFileBody: RegisterFileBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/files`, registerFileBody, options);
};

/**
 * Lists user files
 * @summary List Files
 */
export const listFiles = <TData = ListFilesResult>(
  params: { folderId?: string; recursive?: boolean } = {},
  options?: AxiosRequestConfig
): Promise<TData> => {
  const queryParams = {
    ...params,
    recursive: params.recursive !== undefined ? params.recursive.toString() : undefined,
  };

  return apiInstance.get(`/api/files`, {
    ...options,
    params: { ...queryParams, ...options?.params },
  });
};

/**
 * Generates a pre-signed URL for downloading a private file
 * @summary Get 下载 URL
 */
export const get下载Url = <TData = Get下载UrlResult>(
  object名称: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  const encodedObject名称 = encodeURIComponent(object名称);
  return apiInstance.get(`/api/files/download-url?object名称=${encodedObject名称}`, options);
};

/**
 * 删除s a user file
 * @summary 删除 File
 */
export const deleteFile = <TData = 删除FileResult>(id: string, options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.delete(`/api/files/${id}`, options);
};

/**
 * Updates file metadata in the database
 * @summary Update File Metadata
 */
export const updateFile = <TData = UpdateFileResult>(
  id: string,
  updateFileBody: UpdateFileBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.patch(`/api/files/${id}`, updateFileBody, options);
};

/**
 * Moves a file to a different folder
 * @summary Move File
 */
export const moveFile = <TData = MoveFileResult>(
  id: string,
  moveFileBody: MoveFileBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/files/${id}/move`, moveFileBody, options);
};

/**
 * 创建s a multipart upload session
 * @summary 创建 Multipart 上传
 */
export const createMultipart上传 = <TData = 创建Multipart上传Result>(
  createMultipart上传Body: 创建Multipart上传Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/files/multipart/create`, createMultipart上传Body, options);
};

/**
 * Gets a presigned URL for uploading a specific part
 * @summary Get Multipart Part URL
 */
export const getMultipartPartUrl = <TData = GetMultipartPartUrlResult>(
  params: GetMultipartPartUrlParams,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/files/multipart/part-url`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Completes a multipart upload
 * @summary Complete Multipart 上传
 */
export const completeMultipart上传 = <TData = CompleteMultipart上传Result>(
  completeMultipart上传Body: CompleteMultipart上传Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/files/multipart/complete`, completeMultipart上传Body, options);
};

/**
 * Aborts a multipart upload
 * @summary Abort Multipart 上传
 */
export const abortMultipart上传 = <TData = AbortMultipart上传Result>(
  abortMultipart上传Body: AbortMultipart上传Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/files/multipart/abort`, abortMultipart上传Body, options);
};
