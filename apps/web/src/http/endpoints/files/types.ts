import type { AxiosResponse } from "axios";

export interface FileItem {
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

export interface FileOperationRequest {
  name: string;
  description?: string;
  extension: string;
  size: number;
  object名称: string;
  folderId?: string;
}

export interface FileOperationResponse {
  file: FileItem;
  message: string;
}

export interface MessageOnlyResponse {
  message: string;
}

export interface UrlResponse {
  url: string;
}

export interface PresignedUrlResponse extends UrlResponse {
  object名称: string;
}

export interface 下载UrlResponse extends UrlResponse {
  expiresIn: number;
}

export interface ListFiles200 {
  files: FileItem[];
}

export type CheckFileBody = FileOperationRequest;
export type RegisterFileBody = FileOperationRequest;

export interface UpdateFileBody {
  name?: string;
  description?: string | null;
}

export interface MoveFileBody {
  folderId: string | null;
}

// Multipart upload types
export interface 创建Multipart上传Body {
  filename: string;
  extension: string;
}

export interface 创建Multipart上传Response {
  uploadId: string;
  object名称: string;
}

export interface GetMultipartPartUrlParams {
  uploadId: string;
  object名称: string;
  partNumber: string;
}

export interface GetMultipartPartUrlResponse {
  url: string;
}

export interface MultipartPart {
  PartNumber: number;
  ETag: string;
}

export interface CompleteMultipart上传Body {
  uploadId: string;
  object名称: string;
  parts: MultipartPart[];
}

export interface CompleteMultipart上传Response {
  message: string;
}

export interface AbortMultipart上传Body {
  uploadId: string;
  object名称: string;
}

export interface AbortMultipart上传Response {
  message: string;
}

export interface GetPresignedUrlParams {
  filename: string;
  extension: string;
}

export type RegisterFile201 = FileOperationResponse;
export type UpdateFile200 = FileOperationResponse;
export type MoveFile200 = FileOperationResponse;
export type 删除File200 = MessageOnlyResponse;
export type CheckFile201 = MessageOnlyResponse;
export type GetPresignedUrl200 = PresignedUrlResponse;
export type Get下载Url200 = 下载UrlResponse;
export type 创建Multipart上传201 = 创建Multipart上传Response;
export type GetMultipartPartUrl200 = GetMultipartPartUrlResponse;
export type CompleteMultipart上传200 = CompleteMultipart上传Response;
export type AbortMultipart上传200 = AbortMultipart上传Response;

export type GetPresignedUrlResult = AxiosResponse<GetPresignedUrl200>;
export type RegisterFileResult = AxiosResponse<RegisterFile201>;
export type CheckFileResult = AxiosResponse<CheckFile201>;
export type ListFilesResult = AxiosResponse<ListFiles200>;
export type Get下载UrlResult = AxiosResponse<Get下载Url200>;
export type 删除FileResult = AxiosResponse<删除File200>;
export type UpdateFileResult = AxiosResponse<UpdateFile200>;
export type MoveFileResult = AxiosResponse<MoveFile200>;
export type 创建Multipart上传Result = AxiosResponse<创建Multipart上传201>;
export type GetMultipartPartUrlResult = AxiosResponse<GetMultipartPartUrl200>;
export type CompleteMultipart上传Result = AxiosResponse<CompleteMultipart上传200>;
export type AbortMultipart上传Result = AxiosResponse<AbortMultipart上传200>;
