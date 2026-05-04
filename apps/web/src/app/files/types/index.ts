import { EnhancedFileManagerHook } from "@/hooks/use-enhanced-file-manager";

export interface HeaderProps {
  on上传: () => void;
  on创建Folder?: () => void;
}

export interface FileListProps {
  files: any[];
  filteredFiles: any[];
  folders?: any[];
  filteredFolders?: any[];
  fileManager: EnhancedFileManagerHook;
  searchQuery: string;
  on搜索: (query: string) => void;
  on上传: () => void;
}

export interface 搜索BarProps {
  searchQuery: string;
  on搜索: (query: string) => void;
  totalFiles: number;
  totalFolders?: number;
  filteredCount: number;
  filteredFolders?: number;
}

export interface FilesModalsProps {
  fileManager: EnhancedFileManagerHook;
  modals: {
    is上传ModalOpen: boolean;
    on关闭上传Modal: () => void;
  };
  onSuccess: () => Promise<void>;
}
