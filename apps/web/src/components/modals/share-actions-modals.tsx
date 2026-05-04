"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { RecipientSelector } from "@/components/general/recipient-selector";
import { FileTree, TreeFile, TreeFolder } from "@/components/tables/files-tree";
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
import { Switch } from "@/components/ui/switch";
import { addFiles, addFolders, removeFiles, removeFolders, update分享密码 } from "@/http/endpoints";
import { listFolders } from "@/http/endpoints/folders";

export interface 分享操作ModalsProps {
  shareTo删除: any;
  shareTo编辑: any;
  shareToManageFiles: any;
  shareToManageRecipients: any;
  on关闭删除: () => void;
  on关闭编辑: () => void;
  on关闭ManageFiles: () => void;
  on关闭ManageRecipients: () => void;
  on删除: (shareId: string) => Promise<void>;
  on编辑: (shareId: string, data: any) => Promise<void>;
  onManageFiles: (shareId: string, files: string[], folders: string[]) => Promise<void>;
  onManageRecipients: (shareId: string, recipients: string[]) => Promise<void>;
  on编辑File?: (fileId: string, new名称: string, description?: string) => Promise<void>;
  on编辑Folder?: (folderId: string, new名称: string, description?: string) => Promise<void>;
  onSuccess: () => void;
}

export function 分享操作Modals({
  shareTo删除,
  shareTo编辑,
  shareToManageFiles,
  shareToManageRecipients,
  on关闭删除,
  on关闭编辑,
  on关闭ManageFiles,
  on关闭ManageRecipients,
  on删除,
  on编辑,
  onSuccess,
}: 分享操作ModalsProps) {
  const t = useTranslations();
  const [isLoading, setIsLoading] = useState(false);
  const [allFiles, setAllFiles] = useState<any[]>([]);
  const [allFolders, setAllFolders] = useState<any[]>([]);

  const [manageFilesSelectedItems, setManageFilesSelectedItems] = useState<string[]>([]);
  const [manageFilesTreeFiles, setManageFilesTreeFiles] = useState<TreeFile[]>([]);
  const [manageFilesTreeFolders, setManageFilesTreeFolders] = useState<TreeFolder[]>([]);
  const [isManageFilesLoading, setIsManageFilesLoading] = useState(false);
  const [isManageFilesSaving, setIsManageFilesSaving] = useState(false);
  const [manageFiles搜索Query, setManageFiles搜索Query] = useState("");

  React.useEffect(() => {
    const loadAllData = async () => {
      try {
        const [allFoldersResponse, allFilesResponse] = await Promise.all([
          listFolders(),
          fetch("/api/files?recursive=true").then((res) => res.json()),
        ]);
        setAllFolders(allFoldersResponse.data.folders || []);
        setAllFiles(allFilesResponse.files || []);
      } catch (error) {
        console.error("Error loading all files and folders:", error);
        setAllFolders([]);
        setAllFiles([]);
      }
    };

    loadAllData();
  }, []);

  const [editForm, set编辑Form] = useState({
    name: "",
    description: "",
    expiresAt: "",
    is密码Protected: false,
    password: "",
    maxViews: "",
  });

  useEffect(() => {
    if (shareTo编辑) {
      set编辑Form({
        name: shareTo编辑.name || "",
        description: shareTo编辑.description || "",
        expiresAt: shareTo编辑.expiration ? new Date(shareTo编辑.expiration).toISOString().slice(0, 16) : "",
        is密码Protected: Boolean(shareTo编辑.security?.has密码),
        password: "",
        maxViews: shareTo编辑.security?.maxViews?.toString() || "",
      });
    }
  }, [shareTo编辑]);

  const loadManageFilesData = useCallback(async () => {
    try {
      setIsManageFilesLoading(true);

      const treeFiles: TreeFile[] = allFiles.map((file) => ({
        id: file.id,
        name: file.name,
        type: "file" as const,
        size: file.size,
        parentId: file.folderId || null,
      }));

      const treeFolders: TreeFolder[] = allFolders.map((folder) => ({
        id: folder.id,
        name: folder.name,
        type: "folder" as const,
        parentId: folder.parentId || null,
        totalSize: folder.totalSize,
      }));

      setManageFilesTreeFiles(treeFiles);
      setManageFilesTreeFolders(treeFolders);
    } catch (error) {
      console.error("Error loading files and folders:", error);
    } finally {
      setIsManageFilesLoading(false);
    }
  }, [allFiles, allFolders]);

  useEffect(() => {
    if (shareToManageFiles) {
      loadManageFilesData();

      const initialSelectedFiles = shareToManageFiles?.files?.map((f: any) => f.id) || [];
      const initialSelectedFolders = shareToManageFiles?.folders?.map((f: any) => f.id) || [];
      setManageFilesSelectedItems([...initialSelectedFiles, ...initialSelectedFolders]);
    }
  }, [shareToManageFiles, loadManageFilesData]);

  const handle删除 = async () => {
    if (!shareTo删除) return;
    setIsLoading(true);
    await on删除(shareTo删除.id);
    setIsLoading(false);
  };

  const handle编辑 = async () => {
    if (!shareTo编辑) return;
    setIsLoading(true);

    try {
      const updateData = {
        name: editForm.name,
        description: editForm.description,
        expiration: editForm.expiresAt ? new Date(editForm.expiresAt).toISOString() : undefined,
        maxViews: editForm.maxViews ? parseInt(editForm.maxViews) : null,
      };

      await on编辑(shareTo编辑.id, updateData);

      if (!editForm.is密码Protected && shareTo编辑.security.has密码) {
        await update分享密码(shareTo编辑.id, { password: "" });
      } else if (editForm.is密码Protected && editForm.password) {
        await update分享密码(shareTo编辑.id, { password: editForm.password });
      }

      onSuccess();
      on关闭编辑();
      toast.success(t("share操作.editSuccess"));
    } catch {
      toast.error(t("share操作.editError"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleManageFiles保存 = async () => {
    if (!shareToManageFiles?.id) return;

    try {
      setIsManageFilesSaving(true);

      const selectedFiles = manageFilesSelectedItems.filter((id) =>
        manageFilesTreeFiles.some((file) => file.id === id)
      );
      const selectedFolders = manageFilesSelectedItems.filter((id) =>
        manageFilesTreeFolders.some((folder) => folder.id === id)
      );

      const currentFileIds = shareToManageFiles.files?.map((f: any) => f.id) || [];
      const currentFolderIds = shareToManageFiles.folders?.map((f: any) => f.id) || [];

      const filesTo添加 = selectedFiles.filter((id: string) => !currentFileIds.includes(id));
      const filesTo移除 = currentFileIds.filter((id: string) => !selectedFiles.includes(id));

      const foldersTo添加 = selectedFolders.filter((id: string) => !currentFolderIds.includes(id));
      const foldersTo移除 = currentFolderIds.filter((id: string) => !selectedFolders.includes(id));

      const promises = [];

      if (filesTo添加.length > 0) {
        promises.push(addFiles(shareToManageFiles.id, { files: filesTo添加 }));
      }
      if (filesTo移除.length > 0) {
        promises.push(removeFiles(shareToManageFiles.id, { files: filesTo移除 }));
      }
      if (foldersTo添加.length > 0) {
        promises.push(addFolders(shareToManageFiles.id, { folders: foldersTo添加 }));
      }
      if (foldersTo移除.length > 0) {
        promises.push(removeFolders(shareToManageFiles.id, { folders: foldersTo移除 }));
      }

      await Promise.all(promises);
      onSuccess();
      on关闭ManageFiles();
      toast.success(t("share操作.editSuccess"));
    } catch (error) {
      console.error("Error updating share files:", error);
      toast.error(t("share操作.editError"));
      throw error;
    } finally {
      setIsManageFilesSaving(false);
    }
  };

  const handleManageFiles关闭 = () => {
    if (!isManageFilesSaving) {
      setManageFilesSelectedItems([]);
      setManageFiles搜索Query("");
      on关闭ManageFiles();
    }
  };

  return (
    <>
      <Dialog open={!!shareTo删除} onOpenChange={() => on关闭删除()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("share操作.deleteTitle")}</DialogTitle>
            <Dialog描述>{t("share操作.delete确认ation")}</Dialog描述>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={on关闭删除}>
              {t("common.cancel")}
            </Button>
            <Button variant="destructive" disabled={isLoading} onClick={handle删除}>
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!shareTo编辑} onOpenChange={() => on关闭编辑()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("share操作.editTitle")}</DialogTitle>
          </DialogHeader>
          <div class名称="flex flex-col gap-4">
            <div class名称="grid w-full items-center gap-1.5">
              <Label>{t("create分享.nameLabel")}</Label>
              <Input value={editForm.name} onChange={(e) => set编辑Form({ ...editForm, name: e.target.value })} />
            </div>
            <div class名称="grid w-full items-center gap-1.5">
              <Label>{t("create分享.descriptionLabel")}</Label>
              <Input
                value={editForm.description}
                onChange={(e) => set编辑Form({ ...editForm, description: e.target.value })}
                placeholder={t("create分享.descriptionPlaceholder")}
              />
            </div>
            <div class名称="grid w-full items-center gap-1.5">
              <Label>{t("create分享.expirationLabel")}</Label>
              <Input
                placeholder={t("create分享.expirationPlaceholder")}
                type="datetime-local"
                value={editForm.expiresAt}
                onChange={(e) => set编辑Form({ ...editForm, expiresAt: e.target.value })}
              />
            </div>
            <div class名称="grid w-full items-center gap-1.5">
              <Label>{t("create分享.maxViewsLabel")}</Label>
              <Input
                min="1"
                placeholder={t("create分享.maxViewsPlaceholder")}
                type="number"
                value={editForm.maxViews}
                onChange={(e) => set编辑Form({ ...editForm, maxViews: e.target.value })}
              />
            </div>
            <div class名称="flex items-center space-x-2">
              <Switch
                checked={editForm.is密码Protected}
                onCheckedChange={(checked) =>
                  set编辑Form({
                    ...editForm,
                    is密码Protected: checked,
                    password: "",
                  })
                }
              />
              <Label>{t("create分享.passwordProtection")}</Label>
            </div>
            {editForm.is密码Protected && (
              <div class名称="grid w-full items-center gap-1.5">
                <Label>
                  {shareTo编辑?.security?.has密码
                    ? t("share操作.new密码Label")
                    : t("create分享.passwordLabel")}
                </Label>
                <Input
                  placeholder={
                    shareTo编辑?.security?.has密码
                      ? t("share操作.new密码Placeholder")
                      : t("create分享.passwordLabel")
                  }
                  type="password"
                  value={editForm.password}
                  onChange={(e) => set编辑Form({ ...editForm, password: e.target.value })}
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={on关闭编辑}>
              {t("common.cancel")}
            </Button>
            <Button disabled={isLoading} onClick={handle编辑}>
              {t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!shareToManageFiles} onOpenChange={handleManageFiles关闭}>
        <DialogContent class名称="max-w-2xl max-h-[80vh] w-full">
          <DialogHeader>
            <DialogTitle>{t("share操作.manageFilesTitle")}</DialogTitle>
            <Dialog描述>{t("share操作.manageFiles描述")}</Dialog描述>
          </DialogHeader>

          <div class名称="flex flex-col gap-4 flex-1 min-h-0 w-full overflow-hidden">
            {/* 搜索 */}
            <div class名称="space-y-2">
              <Label htmlFor="manage-files-search">{t("common.search")}</Label>
              <Input
                id="manage-files-search"
                type="search"
                placeholder={t("searchBar.placeholder")}
                value={manageFiles搜索Query}
                onChange={(e) => setManageFiles搜索Query(e.target.value)}
                disabled={isManageFilesLoading}
              />
            </div>

            {/* Selection Count */}
            <div class名称="text-sm text-muted-foreground">
              {manageFilesSelectedItems.length > 0 && (
                <span>{t("share操作.itemsSelected", { count: manageFilesSelectedItems.length })}</span>
              )}
            </div>

            {/* File Tree */}
            <div class名称="flex-1 min-h-0 w-full overflow-hidden">
              {isManageFilesLoading ? (
                <div class名称="flex items-center justify-center py-8">
                  <div class名称="text-sm text-muted-foreground">{t("common.loadingSimple")}</div>
                </div>
              ) : (
                <FileTree
                  files={manageFilesTreeFiles.map((file) => ({
                    id: file.id,
                    name: file.name,
                    description: "",
                    extension: "",
                    size: file.size?.toString() || "0",
                    object名称: "",
                    userId: "",
                    folderId: file.parentId,
                    createdAt: "",
                    updatedAt: "",
                  }))}
                  folders={manageFilesTreeFolders.map((folder) => ({
                    id: folder.id,
                    name: folder.name,
                    description: "",
                    parentId: folder.parentId,
                    userId: "",
                    createdAt: "",
                    updatedAt: "",
                    totalSize: folder.totalSize,
                  }))}
                  selectedItems={manageFilesSelectedItems}
                  onSelectionChange={setManageFilesSelectedItems}
                  showFiles={true}
                  showFolders={true}
                  maxHeight="400px"
                  searchQuery={manageFiles搜索Query}
                />
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleManageFiles关闭} disabled={isManageFilesSaving}>
              {t("common.cancel")}
            </Button>
            <Button
              onClick={handleManageFiles保存}
              disabled={isManageFilesLoading || isManageFilesSaving || manageFilesSelectedItems.length === 0}
            >
              {isManageFilesSaving ? t("common.saving") : t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!shareToManageRecipients} onOpenChange={() => on关闭ManageRecipients()}>
        <DialogContent class名称="sm:max-w-[500px] md:max-w-[650px] max-h-[85vh] overflow-hidden">
          <DialogHeader class名称="space-y-3">
            <DialogTitle class名称="text-xl font-semibold">{t("share操作.manageRecipientsTitle")}</DialogTitle>
            <Dialog描述 class名称="text-muted-foreground">
              {t("recipientSelector.modal描述")}
            </Dialog描述>
          </DialogHeader>
          <div class名称="overflow-y-auto max-h-[calc(85vh-140px)] py-2">
            <RecipientSelector
              selectedRecipients={shareToManageRecipients?.recipients || []}
              shareAlias={shareToManageRecipients?.alias?.alias}
              shareId={shareToManageRecipients?.id}
              onSuccess={onSuccess}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
