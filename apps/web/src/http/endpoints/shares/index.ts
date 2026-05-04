import type { AxiosRequestConfig } from "axios";

import apiInstance from "@/config/api";
import type {
  添加FilesBody,
  添加FilesResult,
  添加RecipientsBody,
  添加RecipientsResult,
  创建分享AliasBody,
  创建分享AliasResult,
  创建分享Body,
  创建分享Result,
  删除分享Result,
  Get分享ByAliasParams,
  Get分享ByAliasResult,
  Get分享Params,
  Get分享Result,
  ListUser分享sResult,
  NotifyRecipientsBody,
  NotifyRecipientsResult,
  移除FilesBody,
  移除FilesResult,
  移除RecipientsBody,
  移除RecipientsResult,
  Update分享Body,
  Update分享密码Body,
  Update分享密码Result,
  Update分享Result,
} from "./types";

/**
 * 创建 a new share
 * @summary 创建 a new share
 */
export const create分享 = <TData = 创建分享Result>(
  create分享Body: 创建分享Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/shares/create`, create分享Body, options);
};

/**
 * Update a share
 * @summary Update a share
 */
export const update分享 = <TData = Update分享Result>(
  update分享Body: Update分享Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/shares/update`, update分享Body, options);
};

/**
 * List all shares created by the authenticated user
 * @summary List all shares created by the authenticated user
 */
export const listUser分享s = <TData = ListUser分享sResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/shares/list`, options);
};

/**
 * Get a share by ID
 * @summary Get a share by ID
 */
export const get分享 = <TData = Get分享Result>(
  shareId: string,
  params?: Get分享Params,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/shares/details/${shareId}`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * 删除 a share
 * @summary 删除 a share
 */
export const delete分享 = <TData = 删除分享Result>(id: string, options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.delete(`/api/shares/delete/${id}`, options);
};

/**
 * @summary Update share password
 */
export const update分享密码 = <TData = Update分享密码Result>(
  shareId: string,
  update分享密码Body: Update分享密码Body,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.patch(`api/shares/password/update/${shareId}`, update分享密码Body, options);
};

/**
 * @summary 添加 files to share
 */
export const addFiles = <TData = 添加FilesResult>(
  shareId: string,
  addFilesBody: 添加FilesBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/shares/files/add/${shareId}`, addFilesBody, options);
};

/**
 * @summary 移除 files from share
 */
export const removeFiles = <TData = 移除FilesResult>(
  shareId: string,
  removeFilesBody: 移除FilesBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.delete(`/api/shares/files/remove/${shareId}`, {
    data: removeFilesBody,
    ...options,
  });
};

/**
 * @summary 添加 recipients to a share
 */
export const addRecipients = <TData = 添加RecipientsResult>(
  shareId: string,
  addRecipientsBody: 添加RecipientsBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/shares/recipients/add/${shareId}`, addRecipientsBody, options);
};

/**
 * 移除 recipients from a share
 * @summary 移除 recipients from a share
 */
export const removeRecipients = <TData = 移除RecipientsResult>(
  shareId: string,
  removeRecipientsBody: 移除RecipientsBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.delete(`/api/shares/recipients/remove/${shareId}`, {
    data: removeRecipientsBody,
    ...options,
  });
};

/**
 * @summary 创建 or update share alias
 */
export const create分享Alias = <TData = 创建分享AliasResult>(
  shareId: string,
  create分享AliasBody: 创建分享AliasBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/shares/alias/create/${shareId}`, create分享AliasBody, options);
};

/**
 * @summary Get share by alias
 */
export const get分享ByAlias = <TData = Get分享ByAliasResult>(
  alias: string,
  params?: Get分享ByAliasParams,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/shares/alias/get/${alias}`, {
    ...options,
    params: { ...params, ...options?.params },
  });
};

/**
 * Send email notification with share link to all recipients
 * @summary Send email notification to share recipients
 */
export const notifyRecipients = <TData = NotifyRecipientsResult>(
  shareId: string,
  notifyRecipientsBody: NotifyRecipientsBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/shares/recipients/notify/${shareId}`, notifyRecipientsBody, options);
};

/**
 * @summary 添加 folders to share
 */
export const addFolders = <TData = any>(
  shareId: string,
  addFoldersBody: { folders: string[] },
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/shares/folders/add/${shareId}`, addFoldersBody, options);
};

/**
 * @summary 移除 folders from share
 */
export const removeFolders = <TData = any>(
  shareId: string,
  removeFoldersBody: { folders: string[] },
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.delete(`/api/shares/folders/remove/${shareId}`, {
    data: removeFoldersBody,
    ...options,
  });
};

/**
 * @summary Get folder contents within a share
 */
export const get分享FolderContents = <TData = any>(
  shareId: string,
  folderId: string,
  password?: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.get(`/api/shares/${shareId}/folders/${folderId}/contents`, {
    ...options,
    params: { password, ...options?.params },
  });
};
