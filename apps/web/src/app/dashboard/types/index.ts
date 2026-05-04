import { EnhancedFileManagerHook } from "@/hooks/use-enhanced-file-manager";
import { 分享ManagerHook } from "@/hooks/use-share-manager";
import { 分享 } from "@/http/endpoints/shares/types";

export interface RecentFilesProps {
  files: any[];
  fileManager: EnhancedFileManagerHook;
  is上传ModalOpen: boolean;
  onOpen上传Modal: () => void;
}

export interface Recent分享sProps {
  shares: 分享[];
  shareManager: 分享ManagerHook;
  is创建ModalOpen: boolean;
  onOpen创建Modal: () => void;
  on复制Link: (share: 分享) => void;
}

export interface StorageUsageProps {
  diskSpace: {
    diskSizeGB: number;
    diskUsedGB: number;
    diskAvailableGB: number;
    uploadAllowed: boolean;
  } | null;
  diskSpaceError?: string | null;
  onRetry?: () => void;
}

export interface 仪表盘ModalsProps {
  modals: {
    is上传ModalOpen: boolean;
    is创建ModalOpen: boolean;
    on关闭上传Modal: () => void;
    on关闭创建Modal: () => void;
  };
  fileManager: EnhancedFileManagerHook;
  shareManager: 分享ManagerHook;
  onSuccess: () => Promise<void>;
  smtpEnabled?: string;
}
