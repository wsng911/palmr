import type { AxiosResponse } from "axios";

export interface FileSizeInfo {
  bytes: number;
  kb: number;
  mb: number;
  gb: number;
}

export interface DiskSpaceInfo {
  diskSizeGB: number;
  diskUsedGB: number;
  diskAvailableGB: number;
  uploadAllowed: boolean;
}

export interface CheckHealth200 {
  status: string;
  timestamp: string;
}

export interface Check上传Allowed200 extends DiskSpaceInfo {
  fileSizeInfo: FileSizeInfo;
}

export type GetDiskSpace200 = DiskSpaceInfo;

export interface GetAppInfo200 {
  app名称: string;
  app描述: string;
  appLogo: string;
  firstUserAccess: boolean;
}

export interface GetSystemInfo200 {
  storageProvider: "s3";
  s3Enabled: boolean;
}

export interface 移除Logo200 {
  message: string;
}

export interface 上传Logo200 {
  logo: string;
}

export interface Check上传AllowedParams {
  fileSize: string;
}

export interface 上传LogoBody {
  file?: unknown;
}

export type GetAppInfoResult = AxiosResponse<GetAppInfo200>;
export type GetSystemInfoResult = AxiosResponse<GetSystemInfo200>;
export type 上传LogoResult = AxiosResponse<上传Logo200>;
export type 移除LogoResult = AxiosResponse<移除Logo200>;
export type CheckHealthResult = AxiosResponse<CheckHealth200>;
export type GetDiskSpaceResult = AxiosResponse<GetDiskSpace200>;
export type Check上传AllowedResult = AxiosResponse<Check上传Allowed200>;
