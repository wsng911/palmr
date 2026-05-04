"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconCheck,
  IconChevronDown,
  IconClipboard复制,
  Icon下载,
  Icon编辑,
  IconEye,
  IconFile,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  copyReverse分享FileToUserFiles,
  deleteReverse分享File,
  downloadReverse分享File,
  updateReverse分享File,
} from "@/http/endpoints/reverse-shares";
import type { Reverse分享File } from "@/http/endpoints/reverse-shares/types";
import { getFileIcon } from "@/utils/file-icons";
import { truncateFile名称 } from "@/utils/file-utils";
import { Reverse分享 } from "../hooks/use-reverse-shares";
import { Reverse分享FilePreviewModal } from "./reverse-share-file-preview-modal";

interface 编辑ingState {
  fileId: string;
  field: string;
}

interface HoverState {
  fileId: string;
  field: string;
}

const getFile名称WithoutExtension = (file名称: string) => {
  return file名称.replace(/\.[^/.]+$/, "");
};

function useFile编辑() {
  const [editingFile, set编辑ingFile] = useState<编辑ingState | null>(null);
  const [editValue, set编辑Value] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingFile && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingFile]);

  const start编辑 = (fileId: string, field: string, currentValue: string) => {
    set编辑ingFile({ fileId, field });
    if (field === "name") {
      const nameWithoutExtension = getFile名称WithoutExtension(currentValue);
      set编辑Value(nameWithoutExtension);
    } else {
      set编辑Value(currentValue);
    }
  };

  const cancel编辑 = () => {
    set编辑ingFile(null);
    set编辑Value("");
  };

  return {
    editingFile,
    editValue,
    set编辑Value,
    inputRef,
    start编辑,
    cancel编辑,
  };
}

const formatFileSize = (sizeString: string) => {
  const sizeInBytes = parseInt(sizeString);
  if (sizeInBytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const k = 1024;
  const i = Math.floor(Math.log(sizeInBytes) / Math.log(k));
  return `${parseFloat((sizeInBytes / Math.pow(k, i)).toFixed(1))} ${units[i]}`;
};

const formatDate = (dateString: string, t: any) => {
  try {
    return format(new Date(dateString), "dd/MM/yyyy HH:mm", { locale: ptBR });
  } catch {
    return t("reverse分享s.modals.receivedFiles.invalidDate");
  }
};

const getFileExtension = (file名称: string) => {
  const match = file名称.match(/\.[^/.]+$/);
  return match ? match[0] : "";
};

const getSenderDisplay = (file: Reverse分享File, t: any) => {
  if (file.uploader名称 && file.uploader邮箱) {
    return `${file.uploader名称} (${file.uploader邮箱})`;
  }
  if (file.uploader名称) return file.uploader名称;
  if (file.uploader邮箱) return file.uploader邮箱;
  return t("reverse分享s.components.fileRow.anonymous");
};

const getSenderInitials = (file: Reverse分享File) => {
  if (file.uploader名称) {
    return file.uploader名称
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }
  if (file.uploader邮箱) {
    return file.uploader邮箱[0].toUpperCase();
  }
  return "?";
};

interface 编辑ableFieldProps {
  file: Reverse分享File;
  field: "name" | "description";
  is编辑ing: boolean;
  editValue: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  isHovered: boolean;
  onStart编辑: (fileId: string, field: string, currentValue: string) => void;
  on保存编辑: () => void;
  on取消编辑: () => void;
  on编辑ValueChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

function 编辑ableField({
  file,
  field,
  is编辑ing,
  editValue,
  inputRef,
  isHovered,
  onStart编辑,
  on保存编辑,
  on取消编辑,
  on编辑ValueChange,
  onKeyDown,
}: 编辑ableFieldProps) {
  const t = useTranslations();

  if (is编辑ing) {
    return (
      <div class名称="flex items-center gap-1 flex-1">
        {field === "name" ? (
          <div class名称="flex items-center">
            <Input
              ref={inputRef}
              value={editValue}
              onChange={(e) => on编辑ValueChange(e.target.value)}
              onKeyDown={onKeyDown}
              class名称="h-8 text-sm font-medium rounded-r-none border-r-0"
              onClick={(e) => e.stopPropagation()}
            />
            <div class名称="h-8 px-2 bg-muted border border-l-0 rounded-r text-sm font-medium flex items-center text-muted-foreground">
              {getFileExtension(file.name)}
            </div>
          </div>
        ) : (
          <Input
            ref={inputRef}
            value={editValue}
            onChange={(e) => on编辑ValueChange(e.target.value)}
            onKeyDown={onKeyDown}
            class名称="h-6 text-xs"
            placeholder={t("reverse分享s.components.fileRow.add描述")}
            onClick={(e) => e.stopPropagation()}
          />
        )}
        <Button
          size="icon"
          variant="ghost"
          class名称="h-5 w-5 text-green-600 hover:text-green-700 flex-shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            on保存编辑();
          }}
          title={t("reverse分享s.components.editField.saveChanges")}
        >
          <IconCheck class名称="h-3 w-3" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          class名称="h-5 w-5 text-red-600 hover:text-red-700 flex-shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            on取消编辑();
          }}
          title={t("reverse分享s.components.editField.cancel编辑")}
        >
          <IconX class名称="h-3 w-3" />
        </Button>
      </div>
    );
  }

  const currentValue = field === "name" ? file.name : file.description;
  const displayValue = field === "name" ? getFile名称WithoutExtension(file.name) : currentValue;

  return (
    <div class名称="flex items-center gap-1 flex-1 min-w-0">
      <div
        class名称={`${field === "name" ? "font-medium" : "text-sm text-muted-foreground"} truncate max-w-[200px]`}
        title={currentValue || ""}
      >
        {field === "name" ? (
          <>
            <span class名称="text-foreground">{displayValue}</span>
            <span class名称="text-muted-foreground">{getFileExtension(file.name)}</span>
          </>
        ) : (
          displayValue || ""
        )}
      </div>
      <div class名称="w-6 flex justify-center flex-shrink-0">
        <Button
          size="icon"
          variant="ghost"
          class名称={`h-5 w-5 text-muted-foreground hover:text-foreground hidden sm:block transition-opacity ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onStart编辑(file.id, field, currentValue || "");
          }}
          title={t("reverse分享s.components.file操作.edit")}
        >
          <Icon编辑 class名称="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}

interface FileRowProps {
  file: Reverse分享File;
  editingFile: 编辑ingState | null;
  editValue: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  hoveredFile: HoverState | null;
  copyingFile: string | null;
  isSelected: boolean;
  onStart编辑: (fileId: string, field: string, currentValue: string) => void;
  on保存编辑: () => void;
  on取消编辑: () => void;
  on编辑ValueChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onSetHoveredFile: (hover: HoverState | null) => void;
  onPreview: (file: Reverse分享File) => void;
  on下载: (file: Reverse分享File) => void;
  on删除: (file: Reverse分享File) => void;
  on复制: (file: Reverse分享File) => void;
  onSelectFile: (fileId: string, checked: boolean) => void;
}

function FileRow({
  file,
  editingFile,
  editValue,
  inputRef,
  hoveredFile,
  copyingFile,
  isSelected,
  onStart编辑,
  on保存编辑,
  on取消编辑,
  on编辑ValueChange,
  onKeyDown,
  onSetHoveredFile,
  onPreview,
  on下载,
  on删除,
  on复制,
  onSelectFile,
}: FileRowProps) {
  const t = useTranslations();
  const { icon: FileIcon, color } = getFileIcon(file.name);

  return (
    <TableRow key={file.id}>
      <TableCell>
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked: boolean) => onSelectFile(file.id, checked)}
          aria-label={t("reverse分享s.modals.receivedFiles.selectFile", { file名称: file.name })}
        />
      </TableCell>
      <TableCell>
        <div class名称="flex items-center gap-3">
          <FileIcon class名称={`h-8 w-8 ${color} flex-shrink-0`} />
          <div class名称="min-w-0 flex-1">
            <div
              onMouseEnter={() => onSetHoveredFile({ fileId: file.id, field: "name" })}
              onMouseLeave={() => onSetHoveredFile(null)}
            >
              <编辑ableField
                file={file}
                field="name"
                is编辑ing={editingFile?.fileId === file.id && editingFile?.field === "name"}
                editValue={editValue}
                inputRef={inputRef}
                isHovered={hoveredFile?.fileId === file.id && hoveredFile?.field === "name"}
                onStart编辑={onStart编辑}
                on保存编辑={on保存编辑}
                on取消编辑={on取消编辑}
                on编辑ValueChange={on编辑ValueChange}
                onKeyDown={onKeyDown}
              />
            </div>
            {file.description && (
              <div
                class名称="mt-1"
                onMouseEnter={() => onSetHoveredFile({ fileId: file.id, field: "description" })}
                onMouseLeave={() => onSetHoveredFile(null)}
              >
                <编辑ableField
                  file={file}
                  field="description"
                  is编辑ing={editingFile?.fileId === file.id && editingFile?.field === "description"}
                  editValue={editValue}
                  inputRef={inputRef}
                  isHovered={hoveredFile?.fileId === file.id && hoveredFile?.field === "description"}
                  onStart编辑={onStart编辑}
                  on保存编辑={on保存编辑}
                  on取消编辑={on取消编辑}
                  on编辑ValueChange={on编辑ValueChange}
                  onKeyDown={onKeyDown}
                />
              </div>
            )}
          </div>
        </div>
      </TableCell>
      <TableCell class名称="font-mono text-sm">{formatFileSize(file.size)}</TableCell>
      <TableCell class名称="max-w-[200px]">
        <div class名称="flex items-center gap-2 min-w-0">
          <Avatar class名称="h-6 w-6 flex-shrink-0">
            <AvatarFallback class名称="text-xs">{getSenderInitials(file)}</AvatarFallback>
          </Avatar>
          <span class名称="text-sm truncate min-w-0" title={getSenderDisplay(file, t)}>
            {getSenderDisplay(file, t)}
          </span>
        </div>
      </TableCell>
      <TableCell class名称="text-sm text-muted-foreground">{formatDate(file.createdAt, t)}</TableCell>
      <TableCell class名称="text-right">
        <div class名称="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPreview(file)}
            title={t("reverse分享s.components.file操作.preview")}
          >
            <IconEye class名称="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => on复制(file)}
            disabled={copyingFile === file.id}
            title={
              copyingFile === file.id
                ? t("reverse分享s.components.file操作.copying")
                : t("reverse分享s.components.file操作.copyToMyFiles")
            }
            class名称="text-blue-600 hover:text-blue-700 hover:bg-blue-50 disabled:opacity-50"
          >
            {copyingFile === file.id ? (
              <div class名称="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
            ) : (
              <IconClipboard复制 class名称="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => on下载(file)}
            title={t("reverse分享s.components.file操作.download")}
          >
            <Icon下载 class名称="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => on删除(file)}
            title={t("reverse分享s.components.file操作.delete")}
            class名称="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <IconTrash class名称="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

interface ReceivedFilesModalProps {
  reverse分享: Reverse分享 | null;
  isOpen: boolean;
  on关闭: () => void;
  onRefresh?: () => Promise<void>;
  refreshReverse分享?: (id: string) => Promise<void>;
}

export function ReceivedFilesModal({
  reverse分享,
  isOpen,
  on关闭,
  onRefresh,
  refreshReverse分享,
}: ReceivedFilesModalProps) {
  const t = useTranslations();
  const [previewFile, setPreviewFile] = useState<Reverse分享File | null>(null);
  const [hoveredFile, setHoveredFile] = useState<HoverState | null>(null);
  const [copyingFile, set复制ingFile] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [bulk复制ing, setBulk复制ing] = useState(false);
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [show删除确认, setShow删除确认] = useState(false);
  const [filesTo删除Bulk, setFilesTo删除Bulk] = useState<Reverse分享File[]>([]);

  const { editingFile, editValue, set编辑Value, inputRef, start编辑, cancel编辑 } = useFile编辑();

  useEffect(() => {
    setSelectedFiles(new Set());
  }, [reverse分享?.files]);

  const getTotalSize = () => {
    if (!reverse分享?.files) return "0 B";
    const totalBytes = reverse分享.files.reduce((acc, file) => acc + parseInt(file.size), 0);
    return formatFileSize(totalBytes.toString());
  };

  const handle下载 = async (file: Reverse分享File) => {
    try {
      const loadingToast = toast.loading(t("reverse分享s.modals.receivedFiles.downloading") || "下载ing...");
      const response = await downloadReverse分享File(file.id);

      const link = document.createElement("a");
      link.href = response.data.url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.dismiss(loadingToast);
      toast.success(t("reverse分享s.modals.receivedFiles.downloadSuccess"));
    } catch (error) {
      console.error("下载 error:", error);
      toast.error(t("reverse分享s.modals.receivedFiles.downloadError"));
    }
  };

  const handlePreview = (file: Reverse分享File) => {
    setPreviewFile(file);
  };

  const save编辑 = async () => {
    if (!editingFile) return;

    try {
      const updateData: { name?: string; description?: string | null } = {};

      if (editingFile.field === "name") {
        updateData.name = editValue.trim();
      } else if (editingFile.field === "description") {
        updateData.description = editValue.trim() || null;
      }

      await updateReverse分享File(editingFile.fileId, updateData);

      if (refreshReverse分享 && reverse分享) {
        await refreshReverse分享(reverse分享.id);
      } else if (onRefresh) {
        await onRefresh();
      }

      toast.success(t("reverse分享s.modals.receivedFiles.editSuccess"));
    } catch (error) {
      console.error("Error updating file:", error);
      toast.error(t("reverse分享s.modals.receivedFiles.editError"));
    } finally {
      cancel编辑();
    }
  };

  const handle删除File = async (file: Reverse分享File) => {
    try {
      await deleteReverse分享File(file.id);

      if (refreshReverse分享 && reverse分享) {
        await refreshReverse分享(reverse分享.id);
      } else if (onRefresh) {
        await onRefresh();
      }

      toast.success(t("reverse分享s.modals.receivedFiles.deleteSuccess"));
    } catch (error) {
      console.error("Error deleting file:", error);
      toast.error(t("reverse分享s.modals.receivedFiles.deleteError"));
    }
  };

  const handle复制File = async (file: Reverse分享File) => {
    try {
      set复制ingFile(file.id);
      await copyReverse分享FileToUserFiles(file.id);
      toast.success(t("reverse分享s.modals.receivedFiles.copySuccess"));
    } catch (error: any) {
      console.error("Error copying file:", error);

      let errorMessage = t("reverse分享s.modals.receivedFiles.copyError");

      if (error.message?.includes("timeout") || error.code === "UND_ERR_SOCKET") {
        errorMessage = t("reverse分享s.modals.receivedFiles.copyErrors.timeout");
      } else if (error.response?.data?.error) {
        const serverError = error.response.data.error;
        if (serverError.includes("File size exceeds") || serverError.includes("Insufficient storage")) {
          errorMessage = serverError;
        } else if (serverError.includes("复制 operation failed")) {
          errorMessage = t("reverse分享s.modals.receivedFiles.copyErrors.failed");
        }
      } else if (error.name === "AbortError") {
        errorMessage = t("reverse分享s.modals.receivedFiles.copyErrors.aborted");
      }
      toast.error(errorMessage);
    } finally {
      set复制ingFile(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      save编辑();
    } else if (e.key === "Escape") {
      cancel编辑();
    }
  };

  if (!reverse分享) return null;

  const files = reverse分享.files || [];

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedFiles(new Set(files.map((file) => file.id)));
    } else {
      setSelectedFiles(new Set());
    }
  };

  const handleSelectFile = (fileId: string, checked: boolean) => {
    const newSelected = new Set(selectedFiles);
    if (checked) {
      newSelected.add(fileId);
    } else {
      newSelected.delete(fileId);
    }
    setSelectedFiles(newSelected);
  };

  const getSelectedFileObjects = () => {
    return files.filter((file) => selectedFiles.has(file.id));
  };

  const isAllSelected = files.length > 0 && selectedFiles.size === files.length;

  const handleBulk下载 = async () => {
    const selectedFileObjects = getSelectedFileObjects();
    if (selectedFileObjects.length === 0) return;

    try {
      const loadingToast = toast.loading(t("shareManager.creatingZip"));

      try {
        // 下载 files individually
        for (const file of selectedFileObjects) {
          const response = await downloadReverse分享File(file.id);
          const link = document.createElement("a");
          link.href = response.data.url;
          link.download = file.name;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }

        toast.dismiss(loadingToast);
        toast.success(t("shareManager.zip下载Success"));
        setSelectedFiles(new Set());
      } catch (error) {
        toast.dismiss(loadingToast);
        toast.error(t("shareManager.zip下载Error"));
        throw error;
      }
    } catch (error) {
      console.error("Error creating ZIP:", error);
    }
  };

  const handleBulk复制ToMyFiles = async () => {
    const selectedFileObjects = getSelectedFileObjects();
    if (selectedFileObjects.length === 0) return;

    toast.promise(
      (async () => {
        setBulk复制ing(true);
        try {
          const copyPromises = selectedFileObjects.map(async (file) => {
            try {
              await copyReverse分享FileToUserFiles(file.id);
            } catch (error: any) {
              console.error(`Error copying file ${file.name}:`, error);
              throw new Error(`Failed to copy ${file.name}: ${error.response?.data?.error || error.message}`);
            }
          });

          await Promise.all(copyPromises);

          setSelectedFiles(new Set());
        } finally {
          setBulk复制ing(false);
        }
      })(),
      {
        loading: t("reverse分享s.modals.receivedFiles.bulk复制Progress", { count: selectedFileObjects.length }),
        success: t("reverse分享s.modals.receivedFiles.bulk复制Success", { count: selectedFileObjects.length }),
        error: (error: any) => {
          if (error.message.includes("File size exceeds") || error.message.includes("Insufficient storage")) {
            return error.message;
          } else {
            return t("reverse分享s.modals.receivedFiles.copyError");
          }
        },
      }
    );
  };

  const handleBulk删除 = () => {
    const selectedFileObjects = getSelectedFileObjects();
    if (selectedFileObjects.length === 0) return;

    setFilesTo删除Bulk(selectedFileObjects);
    setShow删除确认(true);
  };

  const confirmBulk删除 = async () => {
    if (filesTo删除Bulk.length === 0) return;

    setShow删除确认(false);

    toast.promise(
      (async () => {
        setBulkDeleting(true);
        try {
          const deletePromises = filesTo删除Bulk.map(async (file) => {
            try {
              await deleteReverse分享File(file.id);
            } catch (error) {
              console.error(`Error deleting file ${file.name}:`, error);
              throw new Error(`Failed to delete ${file.name}`);
            }
          });

          await Promise.all(deletePromises);

          setSelectedFiles(new Set());
          setFilesTo删除Bulk([]);
          if (onRefresh) {
            await onRefresh();
          }
          if (refreshReverse分享) {
            await refreshReverse分享(reverse分享.id);
          }
        } finally {
          setBulkDeleting(false);
        }
      })(),
      {
        loading: t("reverse分享s.modals.receivedFiles.bulk删除Progress", { count: filesTo删除Bulk.length }),
        success: t("reverse分享s.modals.receivedFiles.bulk删除Success", { count: filesTo删除Bulk.length }),
        error: "Error deleting selected files",
      }
    );
  };

  const showBulk操作 = selectedFiles.size > 0;

  return (
    <>
      <Dialog open={isOpen} onOpenChange={on关闭}>
        <DialogContent class名称="sm:max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <IconFile size={20} />
              {t("reverse分享s.modals.receivedFiles.title")}
            </DialogTitle>
            <Dialog描述>{t("reverse分享s.modals.receivedFiles.description")}</Dialog描述>
          </DialogHeader>

          <div class名称="flex flex-col gap-4 flex-1 min-h-0">
            <div class名称="flex items-center justify-between">
              <div class名称="flex items-center gap-4">
                <Badge variant="secondary" class名称="text-sm">
                  {t("reverse分享s.modals.receivedFiles.fileCount", { count: files.length })}
                </Badge>
                <Badge variant="outline" class名称="text-sm">
                  {t("reverse分享s.modals.receivedFiles.totalSize", { size: getTotalSize() })}
                </Badge>
              </div>
            </div>

            <Separator />

            {showBulk操作 && (
              <div class名称="flex items-center justify-between p-4 bg-muted/30 border rounded-lg">
                <div class名称="flex items-center gap-3">
                  <span class名称="text-sm font-medium text-foreground">
                    {t("reverse分享s.modals.receivedFiles.bulk操作.selected", { count: selectedFiles.size })}
                  </span>
                </div>
                <div class名称="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="default" size="sm" class名称="gap-2">
                        {t("reverse分享s.modals.receivedFiles.bulk操作.actions")}
                        <IconChevronDown class名称="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" class名称="w-[200px]">
                      <DropdownMenuItem class名称="cursor-pointer py-2" onClick={handleBulk下载}>
                        <Icon下载 class名称="h-4 w-4" />
                        {t("reverse分享s.modals.receivedFiles.bulk操作.download")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        class名称="cursor-pointer py-2"
                        onClick={handleBulk复制ToMyFiles}
                        disabled={bulk复制ing}
                      >
                        {bulk复制ing ? (
                          <div class名称="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                        ) : (
                          <IconClipboard复制 class名称="h-4 w-4" />
                        )}
                        {t("reverse分享s.modals.receivedFiles.bulk操作.copyToMyFiles")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        class名称="cursor-pointer py-2 text-destructive focus:text-destructive"
                        onClick={handleBulk删除}
                        disabled={bulkDeleting}
                      >
                        {bulkDeleting ? (
                          <div class名称="animate-spin rounded-full h-4 w-4 border-2 border-red-600 border-t-transparent"></div>
                        ) : (
                          <IconTrash class名称="h-4 w-4" />
                        )}
                        {t("reverse分享s.modals.receivedFiles.bulk操作.delete")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button variant="outline" size="sm" onClick={() => setSelectedFiles(new Set())}>
                    {t("common.cancel")}
                  </Button>
                </div>
              </div>
            )}

            {files.length === 0 ? (
              <div class名称="flex flex-col items-center justify-center flex-1 gap-4 py-12">
                <div class名称="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                  <IconFile class名称="h-8 w-8 text-muted-foreground" />
                </div>
                <div class名称="text-center space-y-2">
                  <h3 class名称="text-lg font-medium">{t("reverse分享s.modals.receivedFiles.noFiles")}</h3>
                  <p class名称="text-muted-foreground max-w-md">
                    {t("reverse分享s.modals.receivedFiles.noFiles描述")}
                  </p>
                </div>
              </div>
            ) : (
              <div class名称="h-[450px] w-full overflow-y-auto rounded-lg border bg-background shadow-sm [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/20">
                <div class名称="p-1">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead class名称="w-[50px]">
                          <Checkbox
                            checked={isAllSelected}
                            onCheckedChange={handleSelectAll}
                            aria-label={t("reverse分享s.modals.receivedFiles.selectAll")}
                          />
                        </TableHead>
                        <TableHead>{t("reverse分享s.modals.receivedFiles.columns.file")}</TableHead>
                        <TableHead>{t("reverse分享s.modals.receivedFiles.columns.size")}</TableHead>
                        <TableHead>{t("reverse分享s.modals.receivedFiles.columns.sender")}</TableHead>
                        <TableHead>{t("reverse分享s.modals.receivedFiles.columns.date")}</TableHead>
                        <TableHead class名称="text-right">
                          {t("reverse分享s.modals.receivedFiles.columns.actions")}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {files.map((file) => (
                        <FileRow
                          key={file.id}
                          file={file}
                          editingFile={editingFile}
                          editValue={editValue}
                          inputRef={inputRef}
                          hoveredFile={hoveredFile}
                          copyingFile={copyingFile}
                          isSelected={selectedFiles.has(file.id)}
                          onStart编辑={start编辑}
                          on保存编辑={save编辑}
                          on取消编辑={cancel编辑}
                          on编辑ValueChange={set编辑Value}
                          onKeyDown={handleKeyDown}
                          onSetHoveredFile={setHoveredFile}
                          onPreview={handlePreview}
                          on下载={handle下载}
                          on删除={handle删除File}
                          on复制={handle复制File}
                          onSelectFile={handleSelectFile}
                        />
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* 删除 确认ation Modal */}
      <Dialog open={show删除确认} onOpenChange={setShow删除确认}>
        <DialogContent class名称="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("reverse分享s.modals.receivedFiles.bulk删除确认Title")}</DialogTitle>
            <Dialog描述>
              {t("reverse分享s.modals.receivedFiles.bulk删除确认Message", { count: filesTo删除Bulk.length })}
            </Dialog描述>
          </DialogHeader>

          <div class名称="max-h-48 overflow-y-auto border rounded-lg p-2">
            <div class名称="space-y-1">
              {filesTo删除Bulk.map((file) => {
                const { icon: FileIcon, color } = getFileIcon(file.name);
                const display名称 = truncateFile名称(file.name);
                return (
                  <div key={file.id} class名称="flex items-center gap-2 p-2 bg-muted/20 rounded text-sm min-w-0">
                    <FileIcon class名称={`h-4 w-4 ${color} flex-shrink-0`} />
                    <span class名称="flex-1 break-all" title={file.name}>
                      {display名称}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <DialogFooter class名称="flex gap-2">
            <Button variant="outline" onClick={() => setShow删除确认(false)}>
              {t("common.cancel")}
            </Button>
            <Button variant="destructive" onClick={confirmBulk删除} disabled={bulkDeleting}>
              {bulkDeleting ? (
                <div class名称="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
              ) : null}
              {t("reverse分享s.modals.receivedFiles.bulk删除确认Button", { count: filesTo删除Bulk.length })}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {previewFile && (
        <Reverse分享FilePreviewModal isOpen={!!previewFile} on关闭={() => setPreviewFile(null)} file={previewFile} />
      )}
    </>
  );
}
