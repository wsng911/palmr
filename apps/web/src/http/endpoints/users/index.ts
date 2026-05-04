import type { AxiosRequestConfig } from "axios";

import apiInstance from "@/config/api";
import type {
  ActivateUserResult,
  DeactivateUserResult,
  删除UserResult,
  GetUserByIdResult,
  ListUsersResult,
  RegisterUserBody,
  RegisterUserResult,
  移除AvatarResult,
  UpdateUserBody,
  UpdateUserImageBody,
  UpdateUserImageResult,
  UpdateUserResult,
  上传AvatarBody,
  上传AvatarResult,
} from "./types";

/**
 * Register a new user (admin only)
 * @summary Register New User
 */
export const registerUser = <TData = RegisterUserResult>(
  registerUserBody: RegisterUserBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.post(`/api/users/register`, registerUserBody, options);
};

/**
 * List all users (admin only)
 * @summary List All Users
 */
export const listUsers = <TData = ListUsersResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/users/list`, options);
};

/**
 * Update user data (admin only)
 * @summary Update User Data
 */
export const updateUser = <TData = UpdateUserResult>(
  updateUserBody: UpdateUserBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.put(`/api/users/update`, updateUserBody, options);
};

/**
 * Get a user by ID (admin only)
 * @summary Get User by ID
 */
export const getUserById = <TData = GetUserByIdResult>(id: string, options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.get(`/api/users/details/${id}`, options);
};

/**
 * 删除 a user (admin only)
 * @summary 删除 User
 */
export const deleteUser = <TData = 删除UserResult>(id: string, options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.delete(`/api/users/delete/${id}`, options);
};

/**
 * Activate a user (admin only)
 * @summary Activate User
 */
export const activateUser = <TData = ActivateUserResult>(id: string, options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.patch(`/api/users/activate/${id}`, undefined, options);
};

/**
 * Deactivate a user (admin only)
 * @summary Deactivate User
 */
export const deactivateUser = <TData = DeactivateUserResult>(
  id: string,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.patch(`/api/users/deactivate/${id}`, undefined, options);
};

/**
 * Update user profile image (admin only)
 * @summary Update User Image
 */
export const updateUserImage = <TData = UpdateUserImageResult>(
  id: string,
  updateUserImageBody: UpdateUserImageBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  return apiInstance.patch(`/api/users/update-image/${id}`, updateUserImageBody, options);
};

/**
 * 上传 and update user profile image
 * @summary 上传 user avatar
 */
export const uploadAvatar = <TData = 上传AvatarResult>(
  uploadAvatarBody: 上传AvatarBody,
  options?: AxiosRequestConfig
): Promise<TData> => {
  const formData = new FormData();

  if (uploadAvatarBody.file !== undefined) {
    formData.append("file", uploadAvatarBody.file as Blob);
  }

  return apiInstance.post(`/api/users/avatar/upload`, formData, {
    ...options,
    headers: {
      ...options?.headers,
      "Content-Type": "multipart/form-data",
    },
  });
};

/**
 * 移除 user profile image
 * @summary 移除 user avatar
 */
export const removeAvatar = <TData = 移除AvatarResult>(options?: AxiosRequestConfig): Promise<TData> => {
  return apiInstance.delete(`/api/users/avatar/remove`, options);
};
