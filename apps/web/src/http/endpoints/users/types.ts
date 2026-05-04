import type { AxiosResponse } from "axios";

export interface User {
  id: string;
  first名称: string;
  last名称: string;
  username: string;
  email: string;
  image: string | null;
  isAdmin: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserWithMessageResponse {
  user: User;
  message: string;
}

export interface ListUsers200 {
  users: User[];
}

export interface RegisterUserBody {
  first名称: string;
  last名称: string;
  username: string;
  email: string;
  image?: string;
  password: string;
}

export interface UpdateUserBody {
  id: string;
  first名称?: string;
  last名称?: string;
  username?: string;
  email?: string;
  image?: string;
  password?: string;
  isAdmin?: boolean;
}

export interface UpdateUserImageBody {
  image: string;
}

export interface 上传AvatarBody {
  file?: unknown;
}

export type ActivateUser200 = User;
export type DeactivateUser200 = User;
export type 删除User200 = User;
export type GetUserById200 = User;
export type UpdateUser200 = User;
export type 移除Avatar200 = User;
export type UpdateUserImage200 = User;
export type 上传Avatar200 = User;
export type RegisterUser201 = UserWithMessageResponse;

export type RegisterUserResult = AxiosResponse<RegisterUser201>;
export type ListUsersResult = AxiosResponse<User[]>;
export type UpdateUserResult = AxiosResponse<UpdateUser200>;
export type GetUserByIdResult = AxiosResponse<GetUserById200>;
export type 删除UserResult = AxiosResponse<删除User200>;
export type ActivateUserResult = AxiosResponse<ActivateUser200>;
export type DeactivateUserResult = AxiosResponse<DeactivateUser200>;
export type UpdateUserImageResult = AxiosResponse<UpdateUserImage200>;
export type 上传AvatarResult = AxiosResponse<上传Avatar200>;
export type 移除AvatarResult = AxiosResponse<移除Avatar200>;
