import type { AxiosResponse } from "axios";

export type FieldRequirement = "HIDDEN" | "OPTIONAL" | "REQUIRED";
export type PageLayout = "WETRANSFER" | "DEFAULT";

export interface Reverse分享File {
  id: string;
  name: string;
  description: string | null;
  extension: string;
  size: string;
  object名称: string;
  uploader邮箱: string | null;
  uploader名称: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Reverse分享Alias {
  id: string;
  alias: string;
  reverse分享Id: string;
  createdAt: string;
  updatedAt: string;
}

export interface BaseReverse分享 {
  id: string;
  name: string | null;
  description: string | null;
  expiration: string | null;
  maxFiles: number | null;
  maxFileSize: number | null;
  allowedFileTypes: string | null;
  pageLayout: string;
  isActive: boolean;
  has密码: boolean;
  nameFieldRequired: string;
  emailFieldRequired: string;
  createdAt: string;
  updatedAt: string;
  creatorId: string;
  files: Reverse分享File[];
}

export interface Reverse分享WithAlias extends BaseReverse分享 {
  alias?: Reverse分享Alias | null;
}

export interface Reverse分享For上传 {
  id: string;
  name: string | null;
  description: string | null;
  maxFiles: number | null;
  maxFileSize: number | null;
  allowedFileTypes: string | null;
  pageLayout: string;
  has密码: boolean;
  currentFileCount: number;
  nameFieldRequired: string;
  emailFieldRequired: string;
}

export interface 创建Reverse分享201 {
  reverse分享: BaseReverse分享;
}

export interface UpdateReverse分享200 {
  reverse分享: BaseReverse分享;
}

export interface ListUserReverse分享s200 {
  reverse分享s: Reverse分享WithAlias[];
}

export interface GetReverse分享200 {
  reverse分享: Reverse分享WithAlias;
}

export interface 删除Reverse分享200 {
  reverse分享: BaseReverse分享;
}

export interface GetReverse分享For上传200 {
  reverse分享: Reverse分享For上传;
}

export interface UpdateReverse分享密码200 {
  reverse分享: BaseReverse分享;
}

export interface GetPresignedUrl200 {
  url: string;
  expiresIn: number;
}

export interface RegisterFile上传201 {
  file: Reverse分享File;
}

export interface CheckReverse分享密码200 {
  valid: boolean;
}

export interface 下载Reverse分享File200 {
  url: string;
  expiresIn: number;
}

export interface 删除Reverse分享File200 {
  file: Reverse分享File;
}

export interface ActivateReverse分享200 {
  reverse分享: BaseReverse分享;
}

export interface DeactivateReverse分享200 {
  reverse分享: BaseReverse分享;
}

export interface UpdateReverse分享File200 {
  file: Reverse分享File;
}

export interface 创建Reverse分享Body {
  name?: string;
  description?: string;
  expiration?: string;
  maxFiles?: number | null;
  maxFileSize?: number | null;
  allowedFileTypes?: string | null;
  password?: string;
  pageLayout?: PageLayout;
  nameFieldRequired?: FieldRequirement;
  emailFieldRequired?: FieldRequirement;
}

export interface UpdateReverse分享Body {
  id: string;
  name?: string;
  description?: string;
  expiration?: string;
  maxFiles?: number | null;
  maxFileSize?: number | null;
  allowedFileTypes?: string | null;
  password?: string | null;
  pageLayout?: PageLayout;
  isActive?: boolean;
  nameFieldRequired?: FieldRequirement;
  emailFieldRequired?: FieldRequirement;
}

export interface UpdateReverse分享密码Body {
  password: string | null;
}

export interface GetPresignedUrlBody {
  object名称: string;
}

export interface RegisterFile上传Body {
  name: string;
  description?: string;
  extension: string;
  size: number;
  object名称: string;
  uploader邮箱?: string;
  uploader名称?: string;
}

export interface CheckReverse分享密码Body {
  password: string;
}

export interface UpdateReverse分享FileBody {
  name?: string;
  description?: string | null;
}

export interface GetReverse分享For上传Params {
  password?: string;
}

export interface RegisterFile上传Params {
  password?: string;
}

export type 创建Reverse分享Result = AxiosResponse<创建Reverse分享201>;
export type UpdateReverse分享Result = AxiosResponse<UpdateReverse分享200>;
export type ListUserReverse分享sResult = AxiosResponse<ListUserReverse分享s200>;
export type GetReverse分享Result = AxiosResponse<GetReverse分享200>;
export type 删除Reverse分享Result = AxiosResponse<删除Reverse分享200>;
export type GetReverse分享For上传Result = AxiosResponse<GetReverse分享For上传200>;
export type UpdateReverse分享密码Result = AxiosResponse<UpdateReverse分享密码200>;
export type GetPresignedUrlResult = AxiosResponse<GetPresignedUrl200>;
export type RegisterFile上传Result = AxiosResponse<RegisterFile上传201>;
export type CheckReverse分享密码Result = AxiosResponse<CheckReverse分享密码200>;
export type 下载Reverse分享FileResult = AxiosResponse<下载Reverse分享File200>;
export type 删除Reverse分享FileResult = AxiosResponse<删除Reverse分享File200>;
export type ActivateReverse分享Result = AxiosResponse<ActivateReverse分享200>;
export type DeactivateReverse分享Result = AxiosResponse<DeactivateReverse分享200>;
export type UpdateReverse分享FileResult = AxiosResponse<UpdateReverse分享File200>;
