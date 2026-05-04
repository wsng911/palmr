"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { IconFolder } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { FileTree, TreeFolder } from "@/components/tables/files-tree";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getFileIcon } from "@/utils/file-icons";

interface MoveItemsModalProps {
  isOpen: boolean;
  on关闭: () => void;
  onMove: (targetFolderId: string | null) => Promise<void>;
  itemsToMove: { files: any[]; folders: any[] } | null;
  title?: string;
  description?: string;
  getAllFolders: () => Promise<any[]>;
  currentFolderId?: string | null;
}

export function MoveItemsModal({
  isOpen,
  on关闭,
  onMove,
  itemsToMove,
  title,
  description,
  getAllFolders,
  currentFolderId = null,
}: MoveItemsModalProps) {
  const t = useTranslations();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [folders, setFolders] = useState<TreeFolder[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [searchQuery, set搜索Query] = useState("");

  const loadFolders = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getAllFolders();

      const excludedIds = new Set(itemsToMove?.folders.map((f) => f.id) || []);

      const treeFolders: TreeFolder[] = data
        .filter((folder) => !excludedIds.has(folder.id))
        .map((folder) => ({
          id: folder.id,
          name: folder.name,
          type: "folder" as const,
          parentId: folder.parentId || null,
          totalSize: folder.totalSize,
        }));

      setFolders(treeFolders);
    } catch (error) {
      console.error("Error loading folders:", error);
    } finally {
      setIsLoading(false);
    }
  }, [getAllFolders, itemsToMove]);

  useEffect(() => {
    if (isOpen) {
      loadFolders();

      if (currentFolderId) {
        setSelectedItems([currentFolderId]);
      } else {
        setSelectedItems(["root"]);
      }
    }
  }, [isOpen, loadFolders, currentFolderId]);

  const firstItemToMove = useMemo(() => {
    if (!itemsToMove) return null;
    if (itemsToMove.files.length > 0) return itemsToMove.files[0];
    if (itemsToMove.folders.length > 0) return itemsToMove.folders[0];
    return null;
  }, [itemsToMove]);

  const foldersWithRoot = useMemo(() => {
    const rootFolder: TreeFolder = {
      id: "root",
      name: t("folder操作.rootFolder"),
      type: "folder" as const,
      parentId: null,
    };
    return [rootFolder, ...folders];
  }, [folders, t]);

  const handleMove = async () => {
    try {
      setIsMoving(true);

      const targetFolderId = selectedItems.length > 0 && selectedItems[0] !== "root" ? selectedItems[0] : null;

      await onMove(targetFolderId);
      on关闭();
    } catch (error) {
      console.error("Error moving items:", error);
    } finally {
      setIsMoving(false);
    }
  };

  const handle关闭 = () => {
    if (!isMoving) {
      setSelectedItems([]);
      set搜索Query("");
      on关闭();
    }
  };

  const handleSelectionChange = (newSelection: string[]) => {
    setSelectedItems(newSelection);
  };

  const selectedFolder =
    selectedItems.length > 0 && selectedItems[0] !== "root"
      ? folders.find((f) => f.id === selectedItems[0])?.name
      : null;

  const itemCount = (itemsToMove?.files.length || 0) + (itemsToMove?.folders.length || 0);

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="max-w-2xl max-h-[80vh] w-full">
        <DialogHeader>
          <DialogTitle>{title || t("moveItems.title", { count: itemCount })}</DialogTitle>
          <Dialog描述>{description || t("moveItems.description", { count: itemCount })}</Dialog描述>
        </DialogHeader>

        <div class名称="flex flex-col gap-4 flex-1 min-h-0 w-full overflow-hidden">
          {/* Items being moved */}
          <div class名称="text-sm">
            <div class名称="font-medium mb-2">{t("moveItems.itemsToMove")}</div>
            <div class名称="max-h-20 overflow-y-auto text-muted-foreground">
              {itemsToMove?.folders.map((folder) => (
                <div key={folder.id} class名称="flex items-center gap-2 truncate">
                  <IconFolder class名称="h-4 w-4 text-primary flex-shrink-0" />
                  <span class名称="truncate">{folder.name}</span>
                </div>
              ))}
              {itemsToMove?.files.map((file) => {
                const { icon: FileIcon, color } = getFileIcon(file.name);
                return (
                  <div key={file.id} class名称="flex items-center gap-2 truncate">
                    <FileIcon class名称={`h-4 w-4 ${color} flex-shrink-0`} />
                    <span class名称="truncate">{file.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 搜索 */}
          <div class名称="space-y-2">
            <Label htmlFor="search">{t("common.search")}</Label>
            <Input
              id="search"
              type="search"
              placeholder={t("searchBar.placeholderFolders")}
              value={searchQuery}
              onChange={(e) => set搜索Query(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Destination Selection */}
          <div class名称="space-y-2">
            <Label>{t("folder操作.selectDestination")}</Label>
            <div class名称="text-sm text-muted-foreground mb-2">
              {selectedItems.length > 0 && selectedItems[0] !== "root" ? (
                <span>
                  {t("moveItems.movingTo")} {selectedFolder}
                </span>
              ) : (
                <span>
                  {t("moveItems.movingTo")} {t("folder操作.rootFolder")}
                </span>
              )}
            </div>
          </div>

          {/* Folder Tree */}
          <div class名称="flex-1 min-h-0 w-full overflow-hidden">
            {isLoading ? (
              <div class名称="flex items-center justify-center py-8">
                <div class名称="text-sm text-muted-foreground">{t("common.loadingSimple")}</div>
              </div>
            ) : (
              <FileTree
                files={[]}
                folders={foldersWithRoot.map((folder: TreeFolder) => ({
                  id: folder.id,
                  name: folder.name,
                  type: "folder" as const,
                  parentId: folder.parentId || null,
                  description: "",
                  userId: "",
                  createdAt: "",
                  updatedAt: "",
                  totalSize: folder.totalSize,
                }))}
                selectedItems={selectedItems}
                onSelectionChange={handleSelectionChange}
                showFiles={false}
                showFolders={true}
                maxHeight="300px"
                singleSelection={true}
                useCheckboxAsRadio={true}
                searchQuery={searchQuery}
                autoExpandToItem={firstItemToMove?.id || null}
              />
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handle关闭} disabled={isMoving}>
            {t("common.cancel")}
          </Button>
          <Button onClick={handleMove} disabled={isLoading || isMoving}>
            {isMoving ? t("common.move") + "..." : t("common.move")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
