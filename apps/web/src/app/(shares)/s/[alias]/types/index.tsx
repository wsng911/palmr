import { 分享 } from "@/http/endpoints/shares/types";

export interface 分享File {
  id: string;
  name: string;
  size: string;
  object名称: string;
  createdAt: string;
}

export interface 分享Folder {
  id: string;
  name: string;
  totalSize: string | null;
  createdAt: string;
}

export interface 分享FilesTableProps {
  files?: 分享File[];
  folders?: 分享Folder[];
  on下载: (object名称: string, file名称: string) => Promise<void>;
  on下载Folder?: (folderId: string, folder名称: string) => Promise<void>;
  onNavigateToFolder?: (folderId: string) => void;
  enableNavigation?: boolean;
}

export type 分享ContentTableProps = 分享FilesTableProps;

export interface 密码ModalProps {
  isOpen: boolean;
  password: string;
  isError: boolean;
  on密码Change: (value: string) => void;
  on提交: () => Promise<void>;
}

export interface 分享DetailsProps {
  share: 分享;
  password?: string;
  on下载: (object名称: string, file名称: string) => Promise<void>;
  onBulk下载?: () => Promise<void>;
}
