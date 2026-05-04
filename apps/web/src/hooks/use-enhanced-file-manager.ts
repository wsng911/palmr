import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { deleteFile, updateFile } from "@/http/endpoints";
import { deleteFolder, registerFolder, updateFolder } from "@/http/endpoints/folders";
import { getCached下载Url } from "@/lib/download-url-cache";

interface FileToRename {
  id: string;
  name: string;
  description?: string;
}

interface FileTo删除 {
  id: string;
  name: string;
}

interface PreviewFile {
  name: string;
  object名称: string;
  description?: string;
}

interface FileTo分享 {
  id: string;
  name: string;
  description?: string;
  size: number;
  object名称: string;
  createdAt: string;
  updatedAt: string;
}

interface FolderToRename {
  id: string;
  name: string;
  description?: string;
}

interface FolderTo删除 {
  id: string;
  name: string;
}

interface FolderTo分享 {
  id: string;
  name: string;
  description?: string;
  object名称: string;
  parentId?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

interface BulkFile {
  id: string;
  name: string;
  description?: string;
  size: number;
  object名称: string;
  folderId?: string;
  createdAt: string;
  updatedAt: string;
  relativePath?: string;
}

interface BulkFolder {
  id: string;
  name: string;
  description?: string;
  object名称: string;
  parentId?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  totalSize?: string;
  _count?: {
    files: number;
    children: number;
  };
}

export interface EnhancedFileManagerHook {
  previewFile: PreviewFile | null;
  fileTo删除: any;
  fileToRename: any;
  fileTo分享: FileTo分享 | null;
  filesTo删除: BulkFile[] | null;
  filesTo分享: BulkFile[] | null;
  filesTo下载: BulkFile[] | null;
  foldersTo删除: BulkFolder[] | null;
  isBulk下载ModalOpen: boolean;

  folderTo删除: FolderTo删除 | null;
  folderToRename: FolderToRename | null;
  folderTo分享: FolderTo分享 | null;
  is创建FolderModalOpen: boolean;

  foldersTo分享: BulkFolder[] | null;
  foldersTo下载: BulkFolder[] | null;

  setFileTo删除: (file: any) => void;
  setFileToRename: (file: any) => void;
  setPreviewFile: (file: PreviewFile | null) => void;
  setFileTo分享: (file: FileTo分享 | null) => void;
  setFilesTo删除: (files: BulkFile[] | null) => void;
  setFilesTo分享: (files: BulkFile[] | null) => void;
  setFilesTo下载: (files: BulkFile[] | null) => void;
  setFoldersTo删除: (folders: BulkFolder[] | null) => void;
  setBulk下载ModalOpen: (open: boolean) => void;

  setFolderTo删除: (folder: FolderTo删除 | null) => void;
  setFolderToRename: (folder: FolderToRename | null) => void;
  setFolderTo分享: (folder: FolderTo分享 | null) => void;
  set创建FolderModalOpen: (open: boolean) => void;
  setFoldersTo分享: (folders: BulkFolder[] | null) => void;
  setFoldersTo下载: (folders: BulkFolder[] | null) => void;

  handle删除: (fileId: string) => Promise<void>;
  handle下载: (object名称: string, file名称: string) => Promise<void>;
  handleRename: (fileId: string, new名称: string, description?: string) => Promise<void>;
  handleBulk删除: (files: BulkFile[], folders?: BulkFolder[]) => void;
  handleBulk分享: (files: BulkFile[], folders?: BulkFolder[]) => void;
  handleBulk下载: (files: BulkFile[], folders?: BulkFolder[]) => void;
  handleBulk下载WithZip: (files: BulkFile[], zip名称: string) => Promise<void>;
  handle删除Bulk: () => Promise<void>;
  handle分享BulkSuccess: () => void;

  handle创建Folder: (data: { name: string; description?: string }, parentId?: string) => Promise<void>;
  handleFolder删除: (folderId: string) => Promise<void>;
  handleFolderRename: (folderId: string, new名称: string, description?: string) => Promise<void>;

  clearSelection?: () => void;
  setClearSelectionCallback?: (callback: () => void) => void;
}

export function useEnhancedFileManager(
  onRefresh: () => Promise<void>,
  clearSelection?: () => void,
  handleImmediateUpdate?: (itemId: string, itemType: "file" | "folder", newParentId: string | null) => void,
  allFiles?: BulkFile[],
  allFolders?: BulkFolder[]
) {
  const t = useTranslations();

  const [previewFile, setPreviewFile] = useState<PreviewFile | null>(null);
  const [fileToRename, setFileToRename] = useState<FileToRename | null>(null);
  const [fileTo删除, setFileTo删除] = useState<FileTo删除 | null>(null);
  const [fileTo分享, setFileTo分享] = useState<FileTo分享 | null>(null);
  const [filesTo删除, setFilesTo删除] = useState<BulkFile[] | null>(null);
  const [filesTo分享, setFilesTo分享] = useState<BulkFile[] | null>(null);
  const [filesTo下载, setFilesTo下载] = useState<BulkFile[] | null>(null);
  const [foldersTo删除, setFoldersTo删除] = useState<BulkFolder[] | null>(null);

  const [folderTo删除, setFolderTo删除] = useState<FolderTo删除 | null>(null);
  const [folderToRename, setFolderToRename] = useState<FolderToRename | null>(null);
  const [folderTo分享, setFolderTo分享] = useState<FolderTo分享 | null>(null);
  const [is创建FolderModalOpen, set创建FolderModalOpen] = useState(false);
  const [isBulk下载ModalOpen, setBulk下载ModalOpen] = useState(false);
  const [clearSelectionCallback, setClearSelectionCallbackState] = useState<(() => void) | null>(null);

  const [foldersTo分享, setFoldersTo分享] = useState<BulkFolder[] | null>(null);
  const [foldersTo下载, setFoldersTo下载] = useState<BulkFolder[] | null>(null);

  const setClearSelectionCallback = useCallback((callback: () => void) => {
    setClearSelectionCallbackState(() => callback);
  }, []);

  const handle下载 = async (object名称: string, file名称: string) => {
    try {
      const loadingToast = toast.loading(t("share.messages.downloadStarted"));
      const url = await getCached下载Url(object名称);
      const link = document.createElement("a");
      link.href = url;
      link.download = file名称;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.dismiss(loadingToast);
      toast.success(t("shareManager.downloadSuccess"));
    } catch (error) {
      console.error(`[FileManager] ❌ 下载 failed for ${file名称}:`, error);
      toast.error(t("share.errors.downloadFailed"));
    }
  };

  const handleRename = async (fileId: string, new名称: string, description?: string) => {
    try {
      await updateFile(fileId, {
        name: new名称,
        description: description || null,
      });
      toast.success(t("files.updateSuccess"));
      setFileToRename(null);
    } catch (error) {
      console.error("Failed to update file:", error);
      toast.error(t("files.updateError"));
    }
  };

  const handle删除 = async (fileId: string) => {
    try {
      // Optimistic update - remove from UI immediately
      if (handleImmediateUpdate) {
        handleImmediateUpdate(fileId, "file", "__DELETE__" as any);
      }

      await deleteFile(fileId);
      toast.success(t("files.deleteSuccess"));
      setFileTo删除(null);
    } catch (error) {
      console.error("Failed to delete file:", error);
      toast.error(t("files.deleteError"));
    }
  };

  const handleBulk删除 = (files: BulkFile[], folders?: BulkFolder[]) => {
    setFilesTo删除(files.length > 0 ? files : null);
    setFoldersTo删除(folders && folders.length > 0 ? folders : null);
  };

  const handleBulk分享 = (files: BulkFile[], folders?: BulkFolder[]) => {
    setFilesTo分享(files);
    setFoldersTo分享(folders || null);
  };

  const handle分享BulkSuccess = () => {
    setFilesTo分享(null);
    setFoldersTo分享(null);
    if (clearSelectionCallback) {
      clearSelectionCallback();
    }
  };

  const handleBulk下载 = (files: BulkFile[], folders?: BulkFolder[]) => {
    setFilesTo下载(files);
    setFoldersTo下载(folders || null);
    setBulk下载ModalOpen(true);

    if (clearSelectionCallback) {
      clearSelectionCallback();
    }
  };

  const handleBulk下载WithZip = async (files: BulkFile[], zip名称: string) => {
    try {
      const folders = foldersTo下载 || [];

      if (files.length === 0 && folders.length === 0) {
        toast.error(t("shareManager.noFilesTo下载"));
        return;
      }

      const loadingToast = toast.loading(t("shareManager.creatingZip"));

      try {
        // Collect all files including those in folders recursively
        const allFilesTo下载: Array<{ url: string; name: string }> = [];

        // Helper function to get all files in a folder recursively with paths
        const getFolderFilesWithPath = (
          targetFolderId: string,
          currentPath: string = ""
        ): Array<{ file: BulkFile; path: string }> => {
          if (!allFiles || !allFolders) return [];

          const filesWithPath: Array<{ file: BulkFile; path: string }> = [];

          // Get direct files in this folder
          const directFiles = allFiles.filter((f) => f.folderId === targetFolderId);
          directFiles.forEach((file) => {
            filesWithPath.push({ file, path: currentPath });
          });

          // Get subfolders and process them recursively
          const subfolders = allFolders.filter((f) => f.parentId === targetFolderId);
          for (const subfolder of subfolders) {
            const subfolderPath = currentPath ? `${currentPath}/${subfolder.name}` : subfolder.name;
            filesWithPath.push(...getFolderFilesWithPath(subfolder.id, subfolderPath));
          }

          return filesWithPath;
        };

        // Get presigned URLs for direct files (not in folders)
        const directFileItems = await Promise.all(
          files.map(async (file) => {
            const url = await getCached下载Url(file.object名称);
            return {
              url,
              name: file.name,
            };
          })
        );
        allFilesTo下载.push(...directFileItems);

        // Get presigned URLs for files in selected folders
        for (const folder of folders) {
          const folderFilesWithPath = getFolderFilesWithPath(folder.id, folder.name);

          const folderFileItems = await Promise.all(
            folderFilesWithPath.map(async ({ file, path }) => {
              const url = await getCached下载Url(file.object名称);
              return {
                url,
                name: path ? `${path}/${file.name}` : file.name,
              };
            })
          );
          allFilesTo下载.push(...folderFileItems);
        }

        if (allFilesTo下载.length === 0) {
          toast.dismiss(loadingToast);
          toast.error(t("shareManager.noFilesTo下载"));
          return;
        }

        // 创建 ZIP with all files
        const { downloadFilesAsZip } = await import("@/utils/zip-download");
        await downloadFilesAsZip(allFilesTo下载, zip名称.endsWith(".zip") ? zip名称 : `${zip名称}.zip`);

        toast.dismiss(loadingToast);
        toast.success(t("shareManager.zip下载Success"));
      } catch (error) {
        toast.dismiss(loadingToast);
        toast.error(t("shareManager.zip下载Error"));
        throw error;
      }

      setBulk下载ModalOpen(false);
      setFilesTo下载(null);
      setFoldersTo下载(null);
      if (clearSelectionCallback) {
        clearSelectionCallback();
      }
    } catch (error) {
      console.error("Error in bulk download:", error);
      setBulk下载ModalOpen(false);
      setFilesTo下载(null);
      setFoldersTo下载(null);
    }
  };

  const handle删除Bulk = async () => {
    if (!filesTo删除 && !foldersTo删除) return;

    try {
      // Optimistic update - remove all items from UI immediately
      if (handleImmediateUpdate) {
        filesTo删除?.forEach((file) => {
          handleImmediateUpdate(file.id, "file", "__DELETE__" as any);
        });
        foldersTo删除?.forEach((folder) => {
          handleImmediateUpdate(folder.id, "folder", "__DELETE__" as any);
        });
      }

      const deletePromises = [];

      if (filesTo删除) {
        deletePromises.push(...filesTo删除.map((file) => deleteFile(file.id)));
      }

      if (foldersTo删除) {
        deletePromises.push(...foldersTo删除.map((folder) => deleteFolder(folder.id)));
      }

      await Promise.all(deletePromises);

      const totalCount = (filesTo删除?.length || 0) + (foldersTo删除?.length || 0);
      toast.success(t("files.bulk删除Success", { count: totalCount }));
      setFilesTo删除(null);
      setFoldersTo删除(null);
    } catch (error) {
      console.error("Failed to delete items:", error);
      toast.error(t("files.bulk删除Error"));
    }
  };

  const handle创建Folder = async (data: { name: string; description?: string }, parentId?: string) => {
    try {
      const folderData = {
        name: data.name,
        description: data.description,
        object名称: `folders/${Date.now()}-${data.name}`,
        parentId: parentId || undefined,
      };

      await registerFolder(folderData);
      toast.success(t("folder操作.folder创建d"));
      set创建FolderModalOpen(false);
      await onRefresh();
    } catch (error) {
      console.error("Error creating folder:", error);
      toast.error(t("folder操作.createFolderError"));
      throw error;
    }
  };

  const handleFolderRename = async (folderId: string, new名称: string, description?: string) => {
    try {
      await updateFolder(folderId, { name: new名称, description });
      toast.success(t("folder操作.folderRenamed"));
      setFolderToRename(null);
      await onRefresh();
    } catch (error) {
      console.error("Error renaming folder:", error);
      toast.error(t("folder操作.renameFolderError"));
    }
  };

  const handleFolder删除 = async (folderId: string) => {
    try {
      if (handleImmediateUpdate) {
        handleImmediateUpdate(folderId, "folder", "__DELETE__" as any);
      }

      await deleteFolder(folderId);
      toast.success(t("folder操作.folder删除d"));
      setFolderTo删除(null);
      if (clearSelectionCallback) {
        clearSelectionCallback();
      }
    } catch (error) {
      console.error("Error deleting folder:", error);
      toast.error(t("folder操作.deleteFolderError"));
    }
  };

  return {
    previewFile,
    setPreviewFile,
    fileToRename,
    setFileToRename,
    fileTo删除,
    setFileTo删除,
    fileTo分享,
    setFileTo分享,
    filesTo删除,
    setFilesTo删除,
    filesTo分享,
    setFilesTo分享,
    filesTo下载,
    setFilesTo下载,
    foldersTo删除,
    setFoldersTo删除,
    isBulk下载ModalOpen,
    setBulk下载ModalOpen,
    handle下载,
    handleRename,
    handle删除,
    handleBulk删除,
    handleBulk分享,
    handleBulk下载,
    handleBulk下载WithZip,
    handle删除Bulk,
    handle分享BulkSuccess,

    folderTo删除,
    setFolderTo删除,
    folderToRename,
    setFolderToRename,
    folderTo分享,
    setFolderTo分享,
    is创建FolderModalOpen,
    set创建FolderModalOpen,
    handle创建Folder,
    handleFolderRename,
    handleFolder删除,

    foldersTo分享,
    setFoldersTo分享,
    foldersTo下载,
    setFoldersTo下载,

    clearSelection,
    setClearSelectionCallback,
  };
}
