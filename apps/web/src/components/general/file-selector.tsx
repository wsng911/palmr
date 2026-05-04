"use client";

import { useCallback, useEffect, useState } from "react";
import {
  IconCheck,
  Icon编辑,
  IconEye,
  IconFile,
  IconFolder,
  IconFolderOpen,
  IconMinus,
  IconPlus,
  Icon搜索,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { File操作Modals } from "@/components/modals/file-actions-modals";
import { FilePreviewModal } from "@/components/modals/file-preview-modal";
import { Folder操作Modals } from "@/components/modals/folder-actions-modals";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addFiles, addFolders, listFiles, removeFiles, removeFolders } from "@/http/endpoints";
import { listFolders } from "@/http/endpoints/folders";
import { getFileIcon } from "@/utils/file-icons";

interface FileSelectorProps {
  shareId: string;
  selectedFiles: string[];
  selectedFolders?: string[];
  on保存: (files: string[], folders: string[]) => Promise<void>;
  on编辑File?: (fileId: string, new名称: string, description?: string) => Promise<void>;
  on编辑Folder?: (folderId: string, new名称: string, description?: string) => Promise<void>;
}

export function FileSelector({
  shareId,
  selectedFiles,
  selectedFolders = [],
  on保存,
  on编辑File,
  on编辑Folder,
}: FileSelectorProps) {
  const t = useTranslations();
  const [availableFiles, setAvailableFiles] = useState<any[]>([]);
  const [shareFiles, set分享Files] = useState<any[]>([]);
  const [availableFolders, setAvailableFolders] = useState<any[]>([]);
  const [shareFolders, set分享Folders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchFilter, set搜索Filter] = useState("");
  const [share搜索Filter, set分享搜索Filter] = useState("");
  const [previewFile, setPreviewFile] = useState<any>(null);
  const [fileTo编辑, setFileTo编辑] = useState<any>(null);
  const [folderTo编辑, setFolderTo编辑] = useState<any>(null);

  const loadFiles = useCallback(async () => {
    try {
      const filesResponse = await listFiles();
      const allFiles = filesResponse.data.files || [];

      set分享Files(allFiles.filter((file) => selectedFiles.includes(file.id)));
      setAvailableFiles(allFiles.filter((file) => !selectedFiles.includes(file.id)));

      const foldersResponse = await listFolders();
      const allFolders = foldersResponse.data.folders || [];

      set分享Folders(allFolders.filter((folder) => selectedFolders.includes(folder.id)));
      setAvailableFolders(allFolders.filter((folder) => !selectedFolders.includes(folder.id)));
    } catch {
      toast.error(t("files.loadError"));
    }
  }, [selectedFiles, selectedFolders, t]);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  const addTo分享 = (fileId: string) => {
    const file = availableFiles.find((f) => f.id === fileId);
    if (file) {
      set分享Files([...shareFiles, file]);
      setAvailableFiles(availableFiles.filter((f) => f.id !== fileId));
    }
  };

  const removeFrom分享 = (fileId: string) => {
    const file = shareFiles.find((f) => f.id === fileId);
    if (file) {
      setAvailableFiles([...availableFiles, file]);
      set分享Files(shareFiles.filter((f) => f.id !== fileId));
    }
  };

  const addFolderTo分享 = (folderId: string) => {
    const folder = availableFolders.find((f) => f.id === folderId);
    if (folder) {
      set分享Folders([...shareFolders, folder]);
      setAvailableFolders(availableFolders.filter((f) => f.id !== folderId));
    }
  };

  const removeFolderFrom分享 = (folderId: string) => {
    const folder = shareFolders.find((f) => f.id === folderId);
    if (folder) {
      setAvailableFolders([...availableFolders, folder]);
      set分享Folders(shareFolders.filter((f) => f.id !== folderId));
    }
  };

  const handle保存 = async () => {
    try {
      setIsLoading(true);

      const filesTo添加 = shareFiles.filter((file) => !selectedFiles.includes(file.id)).map((file) => file.id);
      const filesTo移除 = selectedFiles.filter((fileId) => !shareFiles.find((f) => f.id === fileId));

      const foldersTo添加 = shareFolders
        .filter((folder) => !selectedFolders.includes(folder.id))
        .map((folder) => folder.id);
      const foldersTo移除 = selectedFolders.filter((folderId) => !shareFolders.find((f) => f.id === folderId));

      if (filesTo添加.length > 0) {
        await addFiles(shareId, { files: filesTo添加 });
      }

      if (filesTo移除.length > 0) {
        await removeFiles(shareId, { files: filesTo移除 });
      }

      if (foldersTo添加.length > 0) {
        await addFolders(shareId, { folders: foldersTo添加 });
      }

      if (foldersTo移除.length > 0) {
        await removeFolders(shareId, { folders: foldersTo移除 });
      }

      await on保存(
        shareFiles.map((f) => f.id),
        shareFolders.map((f) => f.id)
      );
    } catch {
      toast.error(t("shareManager.filesUpdateError"));
    } finally {
      setIsLoading(false);
    }
  };

  const handle编辑File = async (fileId: string, new名称: string, description?: string) => {
    if (on编辑File) {
      await on编辑File(fileId, new名称, description);
      setFileTo编辑(null);
      await loadFiles();
    }
  };

  const handle编辑Folder = async (folderId: string, new名称: string, description?: string) => {
    if (on编辑Folder) {
      await on编辑Folder(folderId, new名称, description);
      setFolderTo编辑(null);
      await loadFiles();
    }
  };

  const filteredAvailableFiles = availableFiles.filter((file) =>
    file.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const filtered分享Files = shareFiles.filter((file) =>
    file.name.toLowerCase().includes(share搜索Filter.toLowerCase())
  );

  const filteredAvailableFolders = availableFolders.filter((folder) =>
    folder.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const filtered分享Folders = shareFolders.filter((folder) =>
    folder.name.toLowerCase().includes(share搜索Filter.toLowerCase())
  );

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const FileCard = ({ file, isIn分享 }: { file: any; isIn分享: boolean }) => {
    const { icon: FileIcon, color } = getFileIcon(file.name);

    return (
      <div class名称="flex items-center gap-3 p-3 bg-background rounded-lg border group hover:border-muted-foreground/20 transition-colors">
        <FileIcon class名称={`h-5 w-5 ${color} flex-shrink-0`} />
        <div class名称="flex-1 min-w-0">
          <div class名称="font-medium text-sm truncate max-w-[260px]" title={file.name}>
            {file.name}
          </div>
          {file.description && (
            <div class名称="text-xs text-muted-foreground truncate max-w-[260px]" title={file.description}>
              {file.description}
            </div>
          )}
          <div class名称="text-xs text-muted-foreground">{formatFileSize(file.size)}</div>
        </div>
        <div class名称="flex items-center gap-2">
          <div class名称="flex gap-1">
            {on编辑File && (
              <Button
                size="icon"
                variant="ghost"
                class名称="h-7 w-7 hover:bg-muted transition-colors"
                onClick={() => setFileTo编辑(file)}
                title={t("fileSelector.editFile")}
              >
                <Icon编辑 class名称="h-4 w-4" />
              </Button>
            )}
            <Button
              size="icon"
              variant="ghost"
              class名称="h-7 w-7 hover:bg-muted transition-colors"
              onClick={() => setPreviewFile(file)}
              title={t("fileSelector.previewFile")}
            >
              <IconEye class名称="h-4 w-4" />
            </Button>
          </div>

          <div class名称="ml-1">
            <Button
              size="icon"
              variant={isIn分享 ? "destructive" : "default"}
              class名称="h-8 w-8 transition-all"
              onClick={() => (isIn分享 ? removeFrom分享(file.id) : addTo分享(file.id))}
              title={isIn分享 ? t("fileSelector.removeFrom分享") : t("fileSelector.addTo分享")}
            >
              {isIn分享 ? <IconMinus class名称="h-4 w-4" /> : <IconPlus class名称="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  const FolderCard = ({ folder, isIn分享 }: { folder: any; isIn分享: boolean }) => {
    const formatFileSize = (bytes: string | number) => {
      const numBytes = typeof bytes === "string" ? parseInt(bytes) : bytes;
      if (numBytes === 0) return "0 B";
      const k = 1024;
      const sizes = ["B", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(numBytes) / Math.log(k));
      return parseFloat((numBytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
    };

    return (
      <div class名称="flex items-center gap-3 p-3 bg-background rounded-lg border group hover:border-muted-foreground/20 transition-colors">
        <IconFolder class名称="h-5 w-5 text-blue-600 flex-shrink-0" />
        <div class名称="flex-1 min-w-0">
          <div class名称="font-medium text-sm truncate max-w-[260px]" title={folder.name}>
            {folder.name}
          </div>
          {folder.description && (
            <div class名称="text-xs text-muted-foreground truncate max-w-[260px]" title={folder.description}>
              {folder.description}
            </div>
          )}
          <div class名称="text-xs text-muted-foreground">
            {folder.totalSize ? formatFileSize(folder.totalSize) : "—"} • {folder._count?.files || 0} files
          </div>
        </div>
        <div class名称="flex items-center gap-2">
          <div class名称="flex gap-1">
            {on编辑Folder && (
              <Button
                size="icon"
                variant="ghost"
                class名称="h-7 w-7 hover:bg-muted transition-colors"
                onClick={() => setFolderTo编辑(folder)}
                title={t("fileSelector.editFolder")}
              >
                <Icon编辑 class名称="h-4 w-4" />
              </Button>
            )}
          </div>

          <div class名称="ml-1">
            <Button
              size="icon"
              variant={isIn分享 ? "destructive" : "default"}
              class名称="h-8 w-8 transition-all"
              onClick={() => (isIn分享 ? removeFolderFrom分享(folder.id) : addFolderTo分享(folder.id))}
              title={isIn分享 ? "移除 from share" : "添加 to share"}
            >
              {isIn分享 ? <IconMinus class名称="h-4 w-4" /> : <IconPlus class名称="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div class名称="space-y-6">
        <div class名称="space-y-4">
          <div class名称="flex items-center justify-between">
            <div>
              <h3 class名称="text-lg font-medium">分享 Contents ({shareFiles.length + shareFolders.length} items)</h3>
              <p class名称="text-sm text-muted-foreground">Files and folders that will be shared</p>
            </div>
            <Badge variant="secondary" class名称="bg-blue-500/20 text-blue-700">
              {shareFiles.length} files • {shareFolders.length} folders
            </Badge>
          </div>

          {(shareFiles.length > 0 || shareFolders.length > 0) && (
            <div class名称="relative">
              <Icon搜索 class名称="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("searchBar.placeholder")}
                value={share搜索Filter}
                onChange={(e) => set分享搜索Filter(e.target.value)}
                class名称="pl-10"
              />
            </div>
          )}

          {shareFiles.length > 0 || shareFolders.length > 0 ? (
            <div class名称="grid gap-2 max-h-40 overflow-y-auto border rounded-lg p-3 bg-muted/30">
              {filtered分享Folders.map((folder) => (
                <FolderCard key={`folder-${folder.id}`} folder={folder} isIn分享={true} />
              ))}
              {filtered分享Files.map((file) => (
                <FileCard key={`file-${file.id}`} file={file} isIn分享={true} />
              ))}
              {filtered分享Files.length === 0 && filtered分享Folders.length === 0 && share搜索Filter && (
                <div class名称="text-center py-4 text-muted-foreground">
                  <p class名称="text-sm">No items found with "{share搜索Filter}"</p>
                </div>
              )}
            </div>
          ) : (
            <div class名称="text-center py-8 text-muted-foreground border rounded-lg bg-muted/20">
              <IconFolderOpen class名称="h-16 w-16 mx-auto mb-2 text-muted-foreground/50" />
              <p class名称="font-medium">{t("fileSelector.noFilesIn分享")}</p>
              <p class名称="text-sm">{t("fileSelector.addFilesFromList")}</p>
            </div>
          )}
        </div>

        <div class名称="space-y-4">
          <div class名称="flex items-center justify-between">
            <div>
              <h3 class名称="text-lg font-medium">
                Available Items ({filteredAvailableFiles.length + filteredAvailableFolders.length})
              </h3>
              <p class名称="text-sm text-muted-foreground">Files and folders you can add to the share</p>
            </div>
          </div>

          <div class名称="relative">
            <Icon搜索 class名称="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("fileSelector.searchPlaceholder")}
              value={searchFilter}
              onChange={(e) => set搜索Filter(e.target.value)}
              class名称="pl-10"
            />
          </div>

          {filteredAvailableFiles.length > 0 || filteredAvailableFolders.length > 0 ? (
            <div class名称="grid gap-2 max-h-60 overflow-y-auto border rounded-lg p-3 bg-muted/10">
              {filteredAvailableFolders.map((folder) => (
                <FolderCard key={`folder-${folder.id}`} folder={folder} isIn分享={false} />
              ))}
              {filteredAvailableFiles.map((file) => (
                <FileCard key={`file-${file.id}`} file={file} isIn分享={false} />
              ))}
            </div>
          ) : searchFilter ? (
            <div class名称="text-center py-8 text-muted-foreground border rounded-lg bg-muted/20">
              <Icon搜索 class名称="h-16 w-16 mx-auto mb-2 text-muted-foreground/50" />
              <p class名称="font-medium">{t("fileSelector.noFilesFound")}</p>
              <p class名称="text-sm">{t("fileSelector.tryDifferent搜索")}</p>
            </div>
          ) : (
            <div class名称="text-center py-8 text-muted-foreground border rounded-lg bg-muted/20">
              <IconFile class名称="h-16 w-16 mx-auto mb-2 text-muted-foreground/50" />
              <p class名称="font-medium">{t("fileSelector.allFilesIn分享")}</p>
              <p class名称="text-sm">{t("fileSelector.uploadNewFiles")}</p>
            </div>
          )}
        </div>

        <div class名称="flex items-center justify-between pt-4 border-t">
          <div class名称="text-sm text-muted-foreground">
            {t("fileSelector.itemsSelected", { count: shareFiles.length + shareFolders.length })}
          </div>
          <Button onClick={handle保存} disabled={isLoading} class名称="gap-2">
            {isLoading ? (
              <>
                <div class名称="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                {t("common.saving")}
              </>
            ) : (
              <>
                <IconCheck class名称="h-4 w-4" />
                {t("fileSelector.saveChanges")}
              </>
            )}
          </Button>
        </div>
      </div>

      <FilePreviewModal
        isOpen={!!previewFile}
        on关闭={() => setPreviewFile(null)}
        file={previewFile || { name: "", object名称: "" }}
      />

      <File操作Modals
        fileToRename={fileTo编辑}
        fileTo删除={null}
        onRename={handle编辑File}
        on删除={async () => {}}
        on关闭Rename={() => setFileTo编辑(null)}
        on关闭删除={() => {}}
      />

      <Folder操作Modals
        folderTo创建={false}
        on创建Folder={async () => {}}
        on关闭创建={() => {}}
        folderTo编辑={folderTo编辑}
        on编辑Folder={handle编辑Folder}
        on关闭编辑={() => setFolderTo编辑(null)}
        folderTo删除={null}
        on删除Folder={async () => {}}
        on关闭删除={() => {}}
      />
    </>
  );
}
