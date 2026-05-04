"use client";

import { useCallback, useEffect, useState } from "react";
import { IconCalendar, IconEye, IconLock, Icon分享 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { FileTree, TreeFile, TreeFolder } from "@/components/tables/files-tree";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { create分享 } from "@/http/endpoints";

interface 创建分享ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  onSuccess: () => void;
  getAllFilesAndFolders: () => Promise<{ files: any[]; folders: any[] }>;
}

export function 创建分享Modal({ isOpen, on关闭, onSuccess, getAllFilesAndFolders }: 创建分享ModalProps) {
  const t = useTranslations();
  const [currentTab, setCurrentTab] = useState("details");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    password: "",
    expiresAt: "",
    is密码Protected: false,
    maxViews: "",
  });

  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [files, setFiles] = useState<TreeFile[]>([]);
  const [folders, setFolders] = useState<TreeFolder[]>([]);
  const [searchQuery, set搜索Query] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setIsLoadingData(true);
      const data = await getAllFilesAndFolders();

      const treeFiles: TreeFile[] = data.files.map((file) => ({
        id: file.id,
        name: file.name,
        type: "file" as const,
        size: file.size,
        parentId: file.folderId || null,
      }));

      const treeFolders: TreeFolder[] = data.folders.map((folder) => ({
        id: folder.id,
        name: folder.name,
        type: "folder" as const,
        parentId: folder.parentId || null,
        totalSize: folder.totalSize,
      }));

      setFiles(treeFiles);
      setFolders(treeFolders);
    } catch (error) {
      console.error("Error loading files and folders:", error);
    } finally {
      setIsLoadingData(false);
    }
  }, [getAllFilesAndFolders]);

  useEffect(() => {
    if (isOpen) {
      loadData();
      setFormData({
        name: "",
        description: "",
        password: "",
        expiresAt: "",
        is密码Protected: false,
        maxViews: "",
      });
      setSelectedItems([]);
      setCurrentTab("details");
    }
  }, [isOpen, loadData]);

  const handle提交 = async () => {
    if (!formData.name.trim()) {
      toast.error(t("create分享.errors.nameRequired"));
      return;
    }

    if (selectedItems.length === 0) {
      toast.error(t("create分享.errors.selectItems"));
      return;
    }

    try {
      setIsLoading(true);

      const selectedFiles = selectedItems.filter((id) => files.some((file) => file.id === id));
      const selectedFolders = selectedItems.filter((id) => folders.some((folder) => folder.id === id));

      await create分享({
        name: formData.name,
        description: formData.description || undefined,
        password: formData.is密码Protected ? formData.password : undefined,
        expiration: formData.expiresAt
          ? (() => {
              const dateValue = formData.expiresAt;
              if (dateValue.length === 10) {
                return new Date(dateValue + "T23:59:59").toISOString();
              }
              return new Date(dateValue).toISOString();
            })()
          : undefined,
        maxViews: formData.maxViews ? parseInt(formData.maxViews) : undefined,
        files: selectedFiles,
        folders: selectedFolders,
      });

      toast.success(t("create分享.success"));
      onSuccess();
      on关闭();
    } catch (error) {
      console.error("Error creating share:", error);
      toast.error(t("create分享.error"));
    } finally {
      setIsLoading(false);
    }
  };

  const handle关闭 = () => {
    if (!isLoading) {
      on关闭();
    }
  };

  const updateFormData = (field: keyof typeof formData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const selectedCount = selectedItems.length;
  const canProceedToFiles = formData.name.trim().length > 0;
  const can提交 = formData.name.trim().length > 0 && selectedCount > 0;

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="max-w-4xl max-h-[90vh] w-full">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <Icon分享 class名称="h-5 w-5" />
            {t("create分享.title")}
          </DialogTitle>
        </DialogHeader>

        <div class名称="flex flex-col gap-6 flex-1 min-h-0 w-full overflow-hidden">
          <Tabs value={currentTab} onValueChange={setCurrentTab} class名称="flex-1">
            <TabsList class名称="grid w-full grid-cols-2">
              <TabsTrigger value="details">{t("create分享.tabs.shareDetails")}</TabsTrigger>
              <TabsTrigger value="files" disabled={!canProceedToFiles}>
                {t("create分享.tabs.selectFiles")}
                {selectedCount > 0 && (
                  <span class名称="ml-1 text-xs bg-primary text-primary-foreground rounded-full px-2 py-0.5">
                    {selectedCount}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="details" class名称="space-y-4 mt-4">
              <div class名称="space-y-2">
                <Label htmlFor="share-name">{t("create分享.nameLabel")} *</Label>
                <Input
                  id="share-name"
                  value={formData.name}
                  onChange={(e) => updateFormData("name", e.target.value)}
                  placeholder={t("create分享.namePlaceholder")}
                  required
                />
              </div>

              <div class名称="space-y-2">
                <Label htmlFor="share-description">{t("create分享.descriptionLabel")}</Label>
                <Textarea
                  id="share-description"
                  value={formData.description}
                  onChange={(e) => updateFormData("description", e.target.value)}
                  placeholder={t("create分享.descriptionPlaceholder")}
                  rows={3}
                />
              </div>

              <div class名称="flex items-center space-x-2">
                <Switch
                  id="password-protection"
                  checked={formData.is密码Protected}
                  onCheckedChange={(checked) => updateFormData("is密码Protected", checked)}
                />
                <Label htmlFor="password-protection" class名称="flex items-center gap-2">
                  <IconLock class名称="h-4 w-4" />
                  {t("create分享.passwordProtection")}
                </Label>
              </div>

              {formData.is密码Protected && (
                <div class名称="space-y-2">
                  <Label htmlFor="share-password">{t("create分享.passwordLabel")}</Label>
                  <Input
                    id="share-password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => updateFormData("password", e.target.value)}
                    placeholder={t("create分享.passwordPlaceholder")}
                  />
                </div>
              )}

              <div class名称="space-y-2">
                <Label htmlFor="expiration" class名称="flex items-center gap-2">
                  <IconCalendar class名称="h-4 w-4" />
                  {t("create分享.expirationLabel")}
                </Label>
                <Input
                  id="expiration"
                  type="datetime-local"
                  value={formData.expiresAt}
                  onChange={(e) => updateFormData("expiresAt", e.target.value)}
                />
              </div>

              <div class名称="space-y-2">
                <Label htmlFor="max-views" class名称="flex items-center gap-2">
                  <IconEye class名称="h-4 w-4" />
                  {t("create分享.maxViewsLabel")}
                </Label>
                <Input
                  id="max-views"
                  type="number"
                  min="1"
                  value={formData.maxViews}
                  onChange={(e) => updateFormData("maxViews", e.target.value)}
                  placeholder={t("create分享.maxViewsPlaceholder")}
                />
              </div>

              <div class名称="flex justify-end">
                <Button onClick={() => setCurrentTab("files")} disabled={!canProceedToFiles}>
                  {t("create分享.nextSelectFiles")}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="files" class名称="space-y-4 mt-4 flex-1 min-h-0">
              <div class名称="space-y-2">
                <Label htmlFor="file-search">{t("common.search")}</Label>
                <Input
                  id="file-search"
                  type="search"
                  placeholder={t("searchBar.placeholder")}
                  value={searchQuery}
                  onChange={(e) => set搜索Query(e.target.value)}
                  disabled={isLoadingData}
                />
              </div>

              <div class名称="text-sm text-muted-foreground">
                {selectedCount > 0 ? (
                  <span>{t("create分享.itemsSelected", { count: selectedCount })}</span>
                ) : (
                  <span>{t("create分享.selectItemsPrompt")}</span>
                )}
              </div>

              <div class名称="flex-1 min-h-0 w-full overflow-hidden">
                {isLoadingData ? (
                  <div class名称="flex items-center justify-center py-8">
                    <div class名称="text-sm text-muted-foreground">{t("common.loadingSimple")}</div>
                  </div>
                ) : (
                  <FileTree
                    files={files.map((file) => ({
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
                    folders={folders.map((folder) => ({
                      id: folder.id,
                      name: folder.name,
                      description: "",
                      parentId: folder.parentId,
                      userId: "",
                      createdAt: "",
                      updatedAt: "",
                      totalSize: folder.totalSize,
                    }))}
                    selectedItems={selectedItems}
                    onSelectionChange={setSelectedItems}
                    showFiles={true}
                    showFolders={true}
                    maxHeight="400px"
                    searchQuery={searchQuery}
                  />
                )}
              </div>

              <div class名称="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentTab("details")}>
                  {t("common.back")}
                </Button>
                <div class名称="space-x-2">
                  <Button variant="outline" onClick={handle关闭}>
                    {t("common.cancel")}
                  </Button>
                  <Button onClick={handle提交} disabled={!can提交 || isLoading}>
                    {isLoading ? t("common.creating") : t("create分享.create")}
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
