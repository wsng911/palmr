import { useState } from "react";
import { Icon下载, IconEye, IconFolder, IconFolderOpen } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { FilePreviewModal } from "@/components/modals/file-preview-modal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFileIcon } from "@/utils/file-icons";
import { formatFileSize } from "@/utils/format-file-size";

interface 分享File {
  id: string;
  name: string;
  size: string | number;
  object名称: string;
  createdAt: string;
}

interface 分享Folder {
  id: string;
  name: string;
  totalSize?: string | number | null;
  createdAt: string;
}

interface 分享FilesTableProps {
  files?: 分享File[];
  folders?: 分享Folder[];
  on下载: (object名称: string, file名称: string) => Promise<void>;
  on下载Folder?: (folderId: string, folder名称: string) => Promise<void>;
  onNavigateToFolder?: (folderId: string) => void;
  enableNavigation?: boolean;
  share密码?: string;
}

export function 分享FilesTable({
  files = [],
  folders = [],
  on下载,
  on下载Folder,
  onNavigateToFolder,
  enableNavigation = false,
  share密码,
}: 分享FilesTableProps) {
  const t = useTranslations();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{ name: string; object名称: string; type?: string } | null>(null);

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date);
  };

  const handlePreview = (file: { name: string; object名称: string }) => {
    setSelectedFile(file);
    setIsPreviewOpen(true);
  };

  const handle关闭Preview = () => {
    setIsPreviewOpen(false);
    setSelectedFile(null);
  };

  const handleFolderClick = (folderId: string) => {
    if (enableNavigation && onNavigateToFolder) {
      onNavigateToFolder(folderId);
    }
  };

  const handleFolder下载 = async (folderId: string, folder名称: string) => {
    if (enableNavigation && on下载Folder) {
      await on下载Folder(folderId, folder名称);
    } else {
      await on下载(`folder:${folderId}`, folder名称);
    }
  };

  const allItems = [
    ...folders.map((folder) => ({ ...folder, type: "folder" as const })),
    ...files.map((file) => ({ ...file, type: "file" as const })),
  ];

  return (
    <div class名称="flex flex-col gap-4">
      <div class名称="rounded-lg border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow class名称="border-b-0">
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.name")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.size")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.createdAt")}
              </TableHead>
              <TableHead class名称="h-10 w-[110px] text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.actions")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allItems.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} class名称="h-32 text-center text-muted-foreground">
                  <div class名称="flex flex-col items-center gap-2">
                    <IconFolderOpen class名称="h-16 w-16 text-muted-foreground/50" />
                    <p class名称="font-medium">
                      {enableNavigation ? "No files or folders" : "No files or folders shared"}
                    </p>
                    <p class名称="text-sm">{enableNavigation ? "This location is empty" : "This share is empty"}</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              allItems.map((item) => {
                if (item.type === "folder") {
                  return (
                    <TableRow key={`folder-${item.id}`} class名称="hover:bg-muted/50 transition-colors border-0">
                      <TableCell class名称="h-12 px-4 border-0">
                        <div class名称="flex items-center gap-2">
                          <IconFolder class名称="h-5 w-5 text-blue-600" />
                          {enableNavigation ? (
                            <button
                              class名称="truncate max-w-[250px] font-medium text-left hover:underline"
                              onClick={() => handleFolderClick(item.id)}
                            >
                              {item.name}
                            </button>
                          ) : (
                            <span class名称="truncate max-w-[250px] font-medium">{item.name}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell class名称="h-12 px-4">
                        {item.totalSize ? formatFileSize(Number(item.totalSize)) : "—"}
                      </TableCell>
                      <TableCell class名称="h-12 px-4">{formatDateTime(item.createdAt)}</TableCell>
                      <TableCell class名称="h-12 px-4">
                        <div class名称="flex items-center gap-1">
                          {enableNavigation && (
                            <Button
                              size="icon"
                              variant="ghost"
                              class名称="h-8 w-8 hover:bg-muted"
                              onClick={() => handleFolderClick(item.id)}
                              title={t("files.openFolder")}
                            >
                              <IconFolder class名称="h-4 w-4" />
                              <span class名称="sr-only">{t("files.openFolder")}</span>
                            </Button>
                          )}
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-8 w-8 hover:bg-muted"
                            onClick={() => handleFolder下载(item.id, item.name)}
                            title={t("filesTable.actions.download")}
                          >
                            <Icon下载 class名称="h-4 w-4" />
                            <span class名称="sr-only">下载 folder</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                } else {
                  const { icon: FileIcon, color } = getFileIcon(item.name);
                  return (
                    <TableRow key={`file-${item.id}`} class名称="hover:bg-muted/50 transition-colors border-0">
                      <TableCell class名称="h-12 px-4 border-0">
                        <div class名称="flex items-center gap-2">
                          <FileIcon class名称={`h-5 w-5 ${color}`} />
                          <span class名称="truncate max-w-[250px] font-medium">{item.name}</span>
                        </div>
                      </TableCell>
                      <TableCell class名称="h-12 px-4">{formatFileSize(Number(item.size))}</TableCell>
                      <TableCell class名称="h-12 px-4">{formatDateTime(item.createdAt)}</TableCell>
                      <TableCell class名称="h-12 px-4">
                        <div class名称="flex items-center gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-8 w-8 hover:bg-muted"
                            onClick={() => handlePreview({ name: item.name, object名称: item.object名称 })}
                          >
                            <IconEye class名称="h-4 w-4" />
                            <span class名称="sr-only">{t("filesTable.actions.preview")}</span>
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-8 w-8 hover:bg-muted"
                            onClick={() => on下载(item.object名称, item.name)}
                          >
                            <Icon下载 class名称="h-4 w-4" />
                            <span class名称="sr-only">{t("filesTable.actions.download")}</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }
              })
            )}
          </TableBody>
        </Table>
      </div>

      {selectedFile && (
        <FilePreviewModal
          isOpen={isPreviewOpen}
          on关闭={handle关闭Preview}
          file={selectedFile}
          share密码={share密码}
        />
      )}
    </div>
  );
}

export const 分享ContentTable = 分享FilesTable;
