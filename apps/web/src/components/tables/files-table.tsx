import { useEffect, useRef, useState } from "react";
import {
  IconArrowsMove,
  IconCheck,
  IconChevronDown,
  IconDotsVertical,
  Icon下载,
  Icon编辑,
  IconEye,
  IconFolder,
  Icon分享,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFileIcon } from "@/utils/file-icons";
import { formatFileSize } from "@/utils/format-file-size";

interface File {
  id: string;
  name: string;
  description?: string;
  extension: string;
  size: number;
  object名称: string;
  userId: string;
  folderId?: string;
  createdAt: string;
  updatedAt: string;
}

interface Folder {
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

interface FilesTableProps {
  files: File[];
  folders?: Folder[];
  onPreview?: (file: File) => void;
  onRename?: (file: File) => void;
  onUpdate名称?: (fileId: string, new名称: string) => void;
  onUpdate描述?: (fileId: string, new描述: string) => void;
  on下载: (object名称: string, file名称: string) => void;
  on分享?: (file: File) => void;
  on删除?: (file: File) => void;
  onBulk删除?: (files: File[], folders: Folder[]) => void;
  onBulk分享?: (files: File[], folders: Folder[]) => void;
  onBulk下载?: (files: File[], folders: Folder[]) => void;
  onBulkMove?: (files: File[], folders: Folder[]) => void;
  setClearSelectionCallback?: (callback: () => void) => void;
  onNavigateToFolder?: (folderId: string) => void;
  onRenameFolder?: (folder: Folder) => void;
  on删除Folder?: (folder: Folder) => void;
  on分享Folder?: (folder: Folder) => void;
  on下载Folder?: (folderId: string, folder名称: string) => Promise<void>;
  onMoveFolder?: (folder: Folder) => void;
  onMoveFile?: (file: File) => void;
  onUpdateFolder名称?: (folderId: string, new名称: string) => void;
  onUpdateFolder描述?: (folderId: string, new描述: string) => void;
  showBulk操作?: boolean;
  is分享Mode?: boolean;
}

export function FilesTable({
  files,
  folders = [],
  onPreview,
  onRename,
  onUpdate名称,
  onUpdate描述,
  on下载,
  on分享,
  on删除,
  onBulk删除,
  onBulk分享,
  onBulk下载,
  onBulkMove,
  setClearSelectionCallback,
  onNavigateToFolder,
  onRenameFolder,
  on删除Folder,
  on分享Folder,
  on下载Folder,
  onMoveFolder,
  onMoveFile,
  onUpdateFolder名称,
  onUpdateFolder描述,
  showBulk操作 = true,
  is分享Mode = false,
}: FilesTableProps) {
  const t = useTranslations();
  const [editingField, set编辑ingField] = useState<{ fileId: string; field: "name" | "description" } | null>(null);
  const [editingFolderField, set编辑ingFolderField] = useState<{
    folderId: string;
    field: "name" | "description";
  } | null>(null);
  const [editValue, set编辑Value] = useState("");
  const [hoveredField, setHoveredField] = useState<{ fileId: string; field: "name" | "description" } | null>(null);
  const [hoveredFolderField, setHoveredFolderField] = useState<{
    folderId: string;
    field: "name" | "description";
  } | null>(null);
  const [pendingChanges, setPendingChanges] = useState<{ [fileId: string]: { name?: string; description?: string } }>(
    {}
  );
  const [pendingFolderChanges, setPendingFolderChanges] = useState<{
    [folderId: string]: { name?: string; description?: string };
  }>({});

  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [selectedFolders, setSelectedFolders] = useState<Set<string>>(new Set());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingField && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingField]);

  useEffect(() => {
    setPendingChanges({});
  }, [files]);

  useEffect(() => {
    setPendingFolderChanges({});
  }, [folders]);

  const fileIds = files?.map((f) => f.id).join(",");
  useEffect(() => {
    setSelectedFiles(new Set());
  }, [fileIds]);

  const folderIds = folders?.map((f) => f.id).join(",");
  useEffect(() => {
    setSelectedFolders(new Set());
  }, [folderIds]);

  useEffect(() => {
    const clearSelection = () => {
      setSelectedFiles(new Set());
      setSelectedFolders(new Set());
    };
    setClearSelectionCallback?.(clearSelection);
  }, [setClearSelectionCallback]);

  const splitFile名称 = (full名称: string) => {
    const lastDotIndex = full名称.lastIndexOf(".");
    return lastDotIndex === -1
      ? { name: full名称, extension: "" }
      : {
          name: full名称.substring(0, lastDotIndex),
          extension: full名称.substring(lastDotIndex),
        };
  };

  const start编辑Folder = (folderId: string, field: "name" | "description", currentValue: string) => {
    set编辑ingFolderField({ folderId, field });
    set编辑Value(currentValue || "");
  };

  const save编辑Folder = () => {
    if (!editingFolderField) return;

    const { folderId, field } = editingFolderField;

    setPendingFolderChanges((prev) => ({
      ...prev,
      [folderId]: { ...prev[folderId], [field]: editValue },
    }));

    if (field === "name") {
      onUpdateFolder名称?.(folderId, editValue);
    } else {
      onUpdateFolder描述?.(folderId, editValue);
    }

    set编辑ingFolderField(null);
    set编辑Value("");
    setHoveredFolderField(null);
  };

  const cancel编辑Folder = () => {
    set编辑ingFolderField(null);
    set编辑Value("");
    setHoveredFolderField(null);
  };

  const start编辑 = (fileId: string, field: "name" | "description", currentValue: string) => {
    set编辑ingField({ fileId, field });
    if (field === "name") {
      const { name } = splitFile名称(currentValue);
      set编辑Value(name);
    } else {
      set编辑Value(currentValue || "");
    }
  };

  const save编辑 = () => {
    if (!editingField) return;

    const { fileId, field } = editingField;
    if (field === "name") {
      const file = files.find((f) => f.id === fileId);
      if (file) {
        const { extension } = splitFile名称(file.name);
        const newFull名称 = editValue + extension;

        setPendingChanges((prev) => ({
          ...prev,
          [fileId]: { ...prev[fileId], name: newFull名称 },
        }));

        onUpdate名称?.(fileId, newFull名称);
      }
    } else {
      setPendingChanges((prev) => ({
        ...prev,
        [fileId]: { ...prev[fileId], description: editValue },
      }));

      onUpdate描述?.(fileId, editValue);
    }

    set编辑ingField(null);
    set编辑Value("");
    setHoveredField(null);
  };

  const cancel编辑 = () => {
    set编辑ingField(null);
    set编辑Value("");
    setHoveredField(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (editingFolderField) {
        save编辑Folder();
      } else {
        save编辑();
      }
    } else if (e.key === "Escape") {
      if (editingFolderField) {
        cancel编辑Folder();
      } else {
        cancel编辑();
      }
    }
  };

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

  const getDisplayValue = (file: File, field: "name" | "description") => {
    const pendingChange = pendingChanges[file.id];
    if (pendingChange && pendingChange[field] !== undefined) {
      return pendingChange[field];
    }
    return field === "name" ? file.name : file.description;
  };

  const getDisplayFolderValue = (folder: Folder, field: "name" | "description") => {
    const pendingChange = pendingFolderChanges[folder.id];
    if (pendingChange && pendingChange[field] !== undefined) {
      return pendingChange[field];
    }
    return field === "name" ? folder.name : folder.description;
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedFiles(new Set(files.map((file) => file.id)));
      setSelectedFolders(new Set(folders.map((folder) => folder.id)));
    } else {
      setSelectedFiles(new Set());
      setSelectedFolders(new Set());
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

  const handleSelectFolder = (folderId: string, checked: boolean) => {
    const newSelected = new Set(selectedFolders);
    if (checked) {
      newSelected.add(folderId);
    } else {
      newSelected.delete(folderId);
    }
    setSelectedFolders(newSelected);
  };

  const getSelectedFiles = () => {
    return files.filter((file) => selectedFiles.has(file.id));
  };

  const getSelectedFolders = () => {
    return folders.filter((folder) => selectedFolders.has(folder.id));
  };

  const totalItems = files.length + folders.length;
  const selectedItems = selectedFiles.size + selectedFolders.size;
  const isAllSelected = totalItems > 0 && selectedItems === totalItems;

  const handleBulkAction = (action: "delete" | "share" | "download" | "move") => {
    const selectedFileObjects = getSelectedFiles();
    const selectedFolderObjects = getSelectedFolders();

    if (selectedFileObjects.length === 0 && selectedFolderObjects.length === 0) return;

    switch (action) {
      case "delete":
        if (onBulk删除) {
          onBulk删除(selectedFileObjects, selectedFolderObjects);
        }
        break;
      case "share":
        if (onBulk分享) {
          onBulk分享(selectedFileObjects, selectedFolderObjects);
        }
        break;
      case "download":
        if (onBulk下载) {
          onBulk下载(selectedFileObjects, selectedFolderObjects);
        }
        break;
      case "move":
        if (onBulkMove) {
          onBulkMove(selectedFileObjects, selectedFolderObjects);
        }
        break;
    }
  };

  const shouldShowBulk操作 =
    showBulk操作 &&
    (selectedFiles.size > 0 || selectedFolders.size > 0) &&
    (is分享Mode ? onBulk下载 : onBulk删除 || onBulk分享 || onBulk下载 || onBulkMove);

  return (
    <div class名称="space-y-4">
      {shouldShowBulk操作 && (
        <div class名称="flex items-center justify-between p-4 bg-muted/30 border rounded-lg">
          <div class名称="flex items-center gap-3">
            <span class名称="text-sm font-medium text-foreground">
              {t("filesTable.bulk操作.selected", { count: selectedFiles.size + selectedFolders.size })}
            </span>
          </div>
          <div class名称="flex items-center gap-2">
            {is分享Mode ? (
              onBulk下载 && (
                <Button variant="default" size="sm" class名称="gap-2" onClick={() => handleBulkAction("download")}>
                  <Icon下载 class名称="h-4 w-4" />
                  {t("filesTable.bulk操作.download")}
                </Button>
              )
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default" size="sm" class名称="gap-2">
                    {t("filesTable.bulk操作.actions")}
                    <IconChevronDown class名称="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" class名称="w-[200px]">
                  {onBulkMove && (
                    <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => handleBulkAction("move")}>
                      <IconArrowsMove class名称="h-4 w-4" />
                      {t("common.move")}
                    </DropdownMenuItem>
                  )}
                  {onBulk下载 && (
                    <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => handleBulkAction("download")}>
                      <Icon下载 class名称="h-4 w-4" />
                      {t("filesTable.bulk操作.download")}
                    </DropdownMenuItem>
                  )}
                  {onBulk分享 && (
                    <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => handleBulkAction("share")}>
                      <Icon分享 class名称="h-4 w-4" />
                      {t("filesTable.bulk操作.share")}
                    </DropdownMenuItem>
                  )}
                  {onBulk删除 && (
                    <DropdownMenuItem
                      onClick={() => handleBulkAction("delete")}
                      class名称="cursor-pointer py-2 text-destructive focus:text-destructive"
                    >
                      <IconTrash class名称="h-4 w-4" />
                      {t("filesTable.bulk操作.delete")}
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedFiles(new Set());
                setSelectedFolders(new Set());
              }}
            >
              {t("common.cancel")}
            </Button>
          </div>
        </div>
      )}

      <div class名称="rounded-lg shadow-sm overflow-hidden border">
        <Table>
          <TableHeader>
            <TableRow class名称="border-b-0">
              {showBulk操作 && (
                <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4 w-12">
                  <Checkbox
                    checked={isAllSelected}
                    onCheckedChange={handleSelectAll}
                    aria-label={t("filesTable.selectAll")}
                  />
                </TableHead>
              )}
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.name")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.description")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.size")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.createdAt")}
              </TableHead>
              <TableHead class名称="h-10 text-xs font-bold text-muted-foreground bg-muted/50 px-4">
                {t("filesTable.columns.updatedAt")}
              </TableHead>
              <TableHead class名称="h-10 w-[70px] text-xs font-bold text-muted-foreground bg-muted/50 px-4 rounded-tr-lg">
                {t("filesTable.columns.actions")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {folders.map((folder) => {
              const isSelected = selectedFolders.has(folder.id);
              const is编辑ing名称 = editingFolderField?.folderId === folder.id && editingFolderField?.field === "name";
              const is编辑ing描述 =
                editingFolderField?.folderId === folder.id && editingFolderField?.field === "description";
              const isHovering名称 = hoveredFolderField?.folderId === folder.id && hoveredFolderField?.field === "name";
              const isHovering描述Field =
                hoveredFolderField?.folderId === folder.id && hoveredFolderField?.field === "description";

              const display名称 = getDisplayFolderValue(folder, "name") || folder.name;
              const display描述 = getDisplayFolderValue(folder, "description");

              return (
                <TableRow key={folder.id} class名称="group hover:bg-muted/50 transition-colors border-0">
                  {showBulk操作 && (
                    <TableCell class名称="h-12 px-4 border-0">
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked: boolean) => handleSelectFolder(folder.id, checked)}
                        aria-label={`Select folder ${folder.name}`}
                      />
                    </TableCell>
                  )}
                  <TableCell class名称="h-12 px-4 border-0">
                    <div class名称="flex items-center gap-2">
                      <div
                        class名称="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateToFolder?.(folder.id);
                        }}
                        onMouseEnter={() => setHoveredFolderField({ folderId: folder.id, field: "name" })}
                        onMouseLeave={() => setHoveredFolderField(null)}
                      >
                        <IconFolder class名称="h-5.5 w-5.5 text-primary" />
                        <div class名称="flex items-center gap-1 min-w-0 flex-1">
                          {is编辑ing名称 ? (
                            <div class名称="flex items-center gap-1 flex-1">
                              <Input
                                ref={inputRef}
                                value={editValue}
                                onChange={(e) => set编辑Value(e.target.value)}
                                onKeyDown={handleKeyDown}
                                class名称="h-8 text-sm font-medium"
                                onClick={(e) => e.stopPropagation()}
                              />
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-green-600 hover:text-green-700 flex-shrink-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  save编辑Folder();
                                }}
                              >
                                <IconCheck class名称="h-3 w-3" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-red-600 hover:text-red-700 flex-shrink-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  cancel编辑Folder();
                                }}
                              >
                                <IconX class名称="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div class名称="flex items-center gap-1 flex-1">
                              <span
                                class名称="font-medium text-sm text-foreground/90 truncate max-w-[150px]"
                                title={display名称}
                              >
                                {display名称}
                              </span>
                              <div class名称="w-6 flex justify-center flex-shrink-0">
                                {isHovering名称 && !is分享Mode && (
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      start编辑Folder(folder.id, "name", folder.name);
                                    }}
                                  >
                                    <Icon编辑 class名称="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell
                    class名称="h-12 px-4"
                    onMouseEnter={() => setHoveredFolderField({ folderId: folder.id, field: "description" })}
                    onMouseLeave={() => setHoveredFolderField(null)}
                  >
                    <div class名称="flex items-center gap-1">
                      {is编辑ing描述 ? (
                        <div class名称="flex items-center gap-1 flex-1">
                          <Input
                            ref={inputRef}
                            value={editValue}
                            onChange={(e) => set编辑Value(e.target.value)}
                            onKeyDown={handleKeyDown}
                            class名称="h-8 text-sm"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-green-600 hover:text-green-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              save编辑Folder();
                            }}
                          >
                            <IconCheck class名称="h-3 w-3" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-red-600 hover:text-red-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              cancel编辑Folder();
                            }}
                          >
                            <IconX class名称="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <div class名称="flex items-center gap-1 flex-1 min-w-0">
                          <span
                            class名称="text-muted-foreground truncate max-w-[150px]"
                            title={display描述 || "-"}
                          >
                            {display描述 || "-"}
                          </span>
                          <div class名称="w-6 flex justify-center flex-shrink-0">
                            {isHovering描述Field && !is分享Mode && (
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  start编辑Folder(folder.id, "description", folder.description || "");
                                }}
                              >
                                <Icon编辑 class名称="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">
                    {folder.totalSize ? formatFileSize(Number(folder.totalSize)) : "—"}
                  </TableCell>
                  <TableCell class名称="h-12 px-4">{formatDateTime(folder.createdAt)}</TableCell>
                  <TableCell class名称="h-12 px-4">{formatDateTime(folder.updatedAt)}</TableCell>
                  <TableCell class名称="h-12 px-4 text-right">
                    {is分享Mode ? (
                      on下载Folder && (
                        <Button
                          size="icon"
                          variant="ghost"
                          class名称="h-8 w-8 hover:bg-muted"
                          onClick={() => on下载Folder(folder.id, folder.name)}
                        >
                          <Icon下载 class名称="h-4 w-4" />
                          <span class名称="sr-only">{t("filesTable.actions.download")}</span>
                        </Button>
                      )
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" class名称="h-8 w-8 hover:bg-muted cursor-pointer">
                            <IconDotsVertical class名称="h-4 w-4" />
                            <span class名称="sr-only">Folder actions menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" class名称="w-[200px]">
                          {onRenameFolder && (
                            <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onRenameFolder(folder)}>
                              <Icon编辑 class名称="h-4 w-4" />
                              {t("filesTable.actions.edit")}
                            </DropdownMenuItem>
                          )}
                          {onMoveFolder && (
                            <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onMoveFolder(folder)}>
                              <IconArrowsMove class名称="h-4 w-4" />
                              Move
                            </DropdownMenuItem>
                          )}
                          {on下载Folder && (
                            <DropdownMenuItem
                              class名称="cursor-pointer py-2"
                              onClick={() => on下载Folder(folder.id, folder.name)}
                            >
                              <Icon下载 class名称="h-4 w-4" />
                              {t("filesTable.actions.download")}
                            </DropdownMenuItem>
                          )}
                          {on分享Folder && (
                            <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => on分享Folder(folder)}>
                              <Icon分享 class名称="h-4 w-4" />
                              {t("filesTable.actions.share")}
                            </DropdownMenuItem>
                          )}
                          {on删除Folder && (
                            <DropdownMenuItem
                              onClick={() => on删除Folder(folder)}
                              class名称="cursor-pointer py-2 text-destructive focus:text-destructive"
                            >
                              <IconTrash class名称="h-4 w-4" />
                              {t("filesTable.actions.delete")}
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
            {files.map((file) => {
              const { icon: FileIcon, color } = getFileIcon(file.name);
              const is编辑ing名称 = editingField?.fileId === file.id && editingField?.field === "name";
              const is编辑ing描述 = editingField?.fileId === file.id && editingField?.field === "description";
              const isHovering名称 = hoveredField?.fileId === file.id && hoveredField?.field === "name";
              const isHovering描述 = hoveredField?.fileId === file.id && hoveredField?.field === "description";
              const isSelected = selectedFiles.has(file.id);

              const display名称 = getDisplayValue(file, "name") || file.name;
              const display描述 = getDisplayValue(file, "description");

              return (
                <TableRow
                  key={file.id}
                  class名称="group hover:bg-muted/50 transition-colors border-0 cursor-pointer"
                  onClick={(e) => {
                    if (
                      (e.target as HTMLElement).closest(".checkbox-wrapper") ||
                      (e.target as HTMLElement).closest("button") ||
                      (e.target as HTMLElement).closest('[role="menuitem"]')
                    ) {
                      return;
                    }
                    if (onPreview) {
                      onPreview(file);
                    }
                  }}
                >
                  {showBulk操作 && (
                    <TableCell class名称="h-12 px-4 border-0">
                      <div class名称="checkbox-wrapper">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={(checked: boolean) => handleSelectFile(file.id, checked)}
                          aria-label={t("filesTable.selectFile", { file名称: file.name })}
                        />
                      </div>
                    </TableCell>
                  )}
                  <TableCell class名称="h-12 px-4 border-0">
                    <div class名称="flex items-center gap-2">
                      <div
                        class名称="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPreview?.(file);
                        }}
                        onMouseEnter={() => setHoveredField({ fileId: file.id, field: "name" })}
                        onMouseLeave={() => setHoveredField(null)}
                      >
                        <FileIcon class名称={`h-5.5 w-5.5 ${color}`} />
                        <div class名称="flex items-center gap-1 min-w-0 flex-1">
                          {is编辑ing名称 ? (
                            <div class名称="flex items-center gap-1 flex-1">
                              <Input
                                ref={inputRef}
                                value={editValue}
                                onChange={(e) => set编辑Value(e.target.value)}
                                onKeyDown={handleKeyDown}
                                class名称="h-8 text-sm font-medium"
                                onClick={(e) => e.stopPropagation()}
                              />
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-green-600 hover:text-green-700 flex-shrink-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  save编辑();
                                }}
                              >
                                <IconCheck class名称="h-3 w-3" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-red-600 hover:text-red-700 flex-shrink-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  cancel编辑();
                                }}
                              >
                                <IconX class名称="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div class名称="flex items-center gap-1 flex-1 min-w-0">
                              <span class名称="truncate max-w-[200px] font-medium" title={display名称}>
                                {display名称}
                              </span>
                              <div class名称="w-6 flex justify-center flex-shrink-0">
                                {isHovering名称 && !is分享Mode && (
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      start编辑(file.id, "name", display名称);
                                    }}
                                  >
                                    <Icon编辑 class名称="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">
                    <div
                      class名称="flex items-center gap-1"
                      onMouseEnter={() => setHoveredField({ fileId: file.id, field: "description" })}
                      onMouseLeave={() => setHoveredField(null)}
                    >
                      {is编辑ing描述 ? (
                        <div class名称="flex items-center gap-1 flex-1">
                          <Input
                            ref={inputRef}
                            value={editValue}
                            onChange={(e) => set编辑Value(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={t("file操作.add描述Placeholder")}
                            class名称="h-8 text-sm"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-green-600 hover:text-green-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              save编辑();
                            }}
                          >
                            <IconCheck class名称="h-3 w-3" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            class名称="h-6 w-6 text-red-600 hover:text-red-700 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              cancel编辑();
                            }}
                          >
                            <IconX class名称="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <div class名称="flex items-center gap-1 flex-1 min-w-0">
                          <span
                            class名称="text-muted-foreground truncate max-w-[150px]"
                            title={display描述 || "-"}
                          >
                            {display描述 || "-"}
                          </span>
                          <div class名称="w-6 flex justify-center flex-shrink-0">
                            {isHovering描述 && !is分享Mode && (
                              <Button
                                size="icon"
                                variant="ghost"
                                class名称="h-6 w-6 text-muted-foreground hover:text-foreground hidden sm:block"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  start编辑(file.id, "description", display描述 || "");
                                }}
                              >
                                <Icon编辑 class名称="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell class名称="h-12 px-4">{formatFileSize(file.size)}</TableCell>
                  <TableCell class名称="h-12 px-4">{formatDateTime(file.createdAt)}</TableCell>
                  <TableCell class名称="h-12 px-4">{formatDateTime(file.updatedAt || file.createdAt)}</TableCell>
                  <TableCell class名称="h-12 px-4 text-right">
                    {is分享Mode ? (
                      <Button
                        size="icon"
                        variant="ghost"
                        class名称="h-8 w-8 hover:bg-muted"
                        onClick={() => on下载(file.object名称, file.name)}
                      >
                        <Icon下载 class名称="h-4 w-4" />
                        <span class名称="sr-only">{t("filesTable.actions.download")}</span>
                      </Button>
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" class名称="h-8 w-8 hover:bg-muted cursor-pointer">
                            <IconDotsVertical class名称="h-4 w-4" />
                            <span class名称="sr-only">{t("filesTable.actions.menu")}</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" class名称="w-[200px]">
                          {onPreview && (
                            <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onPreview(file)}>
                              <IconEye class名称="h-4 w-4" />
                              {t("filesTable.actions.preview")}
                            </DropdownMenuItem>
                          )}
                          {onRename && (
                            <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onRename(file)}>
                              <Icon编辑 class名称="h-4 w-4" />
                              {t("filesTable.actions.edit")}
                            </DropdownMenuItem>
                          )}
                          {onMoveFile && (
                            <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => onMoveFile(file)}>
                              <IconArrowsMove class名称="h-4 w-4" />
                              {t("common.move")}
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            class名称="cursor-pointer py-2"
                            onClick={() => on下载(file.object名称, file.name)}
                          >
                            <Icon下载 class名称="h-4 w-4" />
                            {t("filesTable.actions.download")}
                          </DropdownMenuItem>
                          {on分享 && (
                            <DropdownMenuItem class名称="cursor-pointer py-2" onClick={() => on分享(file)}>
                              <Icon分享 class名称="h-4 w-4" />
                              {t("filesTable.actions.share")}
                            </DropdownMenuItem>
                          )}
                          {on删除 && (
                            <DropdownMenuItem
                              onClick={() => on删除(file)}
                              class名称="cursor-pointer py-2 text-destructive focus:text-destructive"
                            >
                              <IconTrash class名称="h-4 w-4" />
                              {t("filesTable.actions.delete")}
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
