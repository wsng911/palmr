import { GetReverse分享For上传Result } from "@/http/endpoints/reverse-shares/types";
import { FILE_STATUS } from "../constants";

export type Reverse分享Info = GetReverse分享For上传Result["data"]["reverse分享"];
export type File状态 = (typeof FILE_STATUS)[keyof typeof FILE_STATUS];

export interface DefaultLayoutProps {
  reverse分享: Reverse分享Info | null;
  password: string;
  alias: string;
  isMaxFilesReached: boolean;
  has上传edSuccessfully: boolean;
  on上传Success: () => void;
  isLinkInactive: boolean;
  isLinkNotFound: boolean;
  isLinkExpired: boolean;
}

export interface File上传SectionProps {
  reverse分享: Reverse分享Info;
  password: string;
  alias: string;
  on上传Success?: () => void;
}

export interface FileWithProgress {
  file: File;
  progress: number;
  status: File状态;
  error?: string;
}

export interface 密码ModalProps {
  isOpen: boolean;
  on提交: (password: string) => void;
  on关闭: () => void;
}

export interface WeTransferLayoutProps {
  reverse分享: Reverse分享Info | null;
  password: string;
  alias: string;
  isMaxFilesReached: boolean;
  has上传edSuccessfully: boolean;
  on上传Success: () => void;
  isLinkInactive: boolean;
  isLinkNotFound: boolean;
  isLinkExpired: boolean;
}
