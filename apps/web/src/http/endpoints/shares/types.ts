import type { AxiosResponse } from "axios";

export type 分享Alias = {
  id: string;
  alias: string;
  shareId: string;
  createdAt: string;
  updatedAt: string;
} | null;

export interface 分享File {
  id: string;
  name: string;
  description: string | null;
  extension: string;
  size: string;
  object名称: string;
  userId: string;
  folderId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface 分享Folder {
  id: string;
  name: string;
  description: string | null;
  parentId: string | null;
  totalSize: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    files: number;
    children: number;
  };
}

export interface 分享Recipient {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface 分享Security {
  maxViews: number | null;
  has密码: boolean;
}

export interface 分享 {
  id: string;
  name: string | null;
  description: string | null;
  expiration: string | null;
  views: number;
  createdAt: string;
  updatedAt: string;
  creatorId: string;
  security: 分享Security;
  files: 分享File[];
  folders: 分享Folder[];
  recipients: 分享Recipient[];
  alias: 分享Alias;
}

export interface Simple分享 {
  id: string;
  name: string;
  description: string | null;
}

export interface 创建分享201 {
  share: 分享;
}

export interface Update分享200 {
  share: 分享;
}

export interface Update分享密码200 {
  share: 分享;
}

export interface Get分享200 {
  share: 分享;
}

export interface Get分享ByAlias200 {
  share: 分享;
}

export interface 删除分享200 {
  share: 分享;
}

export interface 移除Recipients200 {
  share: 分享;
}

export interface 移除Files200 {
  share: 分享;
}

export interface 添加Recipients200 {
  share: 分享;
}

export interface 添加Files200 {
  share: Simple分享;
}

export interface ListUser分享s200 {
  shares: 分享[];
}

export interface 创建分享Alias200 {
  alias: {
    id: string;
    alias: string;
    shareId: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface NotifyRecipients200 {
  message: string;
  notifiedRecipients: string[];
}

export interface 创建分享Body {
  name?: string;
  description?: string;
  expiration?: string;
  files?: string[];
  folders?: string[];
  password?: string;
  maxViews?: number | null;
  recipients?: string[];
}

export interface Update分享Body {
  id: string;
  name?: string;
  description?: string;
  expiration?: string;
  password?: string;
  maxViews?: number | null;
  recipients?: string[];
}

export interface Update分享密码Body {
  password: string | null;
}

export interface 添加FilesBody {
  files: string[];
}

export interface 移除FilesBody {
  files: string[];
}

export interface 添加RecipientsBody {
  emails: string[];
}

export interface 移除RecipientsBody {
  emails: string[];
}

export interface 创建分享AliasBody {
  alias: string;
}

export interface NotifyRecipientsBody {
  shareLink: string;
}

export interface Get分享Params {
  password?: string;
}

export interface Get分享ByAliasParams {
  password?: string;
}

export type 创建分享Result = AxiosResponse<创建分享201>;
export type Update分享Result = AxiosResponse<Update分享200>;
export type ListUser分享sResult = AxiosResponse<ListUser分享s200>;
export type Get分享Result = AxiosResponse<Get分享200>;
export type 删除分享Result = AxiosResponse<删除分享200>;
export type Update分享密码Result = AxiosResponse<Update分享密码200>;
export type 添加FilesResult = AxiosResponse<添加Files200>;
export type 移除FilesResult = AxiosResponse<移除Files200>;
export type 添加RecipientsResult = AxiosResponse<添加Recipients200>;
export type 移除RecipientsResult = AxiosResponse<移除Recipients200>;
export type 创建分享AliasResult = AxiosResponse<创建分享Alias200>;
export type Get分享ByAliasResult = AxiosResponse<Get分享ByAlias200>;
export type NotifyRecipientsResult = AxiosResponse<NotifyRecipients200>;
