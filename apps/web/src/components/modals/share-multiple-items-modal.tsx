"use client";

import { useEffect, useState } from "react";
import {
  IconCalendar,
  Icon复制,
  Icon下载,
  IconEye,
  IconFolder,
  IconLink,
  IconLock,
  Icon分享,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import QRCode from "react-qr-code";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { create分享, create分享Alias, listFiles, listFolders } from "@/http/endpoints";
import { customNanoid } from "@/lib/utils";
import { getFileIcon } from "@/utils/file-icons";

interface BulkFile {
  id: string;
  name: string;
  description?: string;
  size: number;
  object名称: string;
  createdAt: string;
  updatedAt: string;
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

interface BulkItem {
  id: string;
  name: string;
  description?: string;
  size?: number;
  type: "file" | "folder";
  createdAt: string;
  updatedAt: string;
}

interface 分享MultipleItemsModalProps {
  files: BulkFile[] | null;
  folders: BulkFolder[] | null;
  isOpen: boolean;
  on关闭: () => void;
  onSuccess: () => void;
}

const generateCustomId = () => customNanoid(10, "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");

export function 分享MultipleItemsModal({ files, folders, isOpen, on关闭, onSuccess }: 分享MultipleItemsModalProps) {
  const t = useTranslations();
  const [step, setStep] = useState<"create" | "link">("create");
  const [shareId, set分享Id] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    password: "",
    expiresAt: "",
    is密码Protected: false,
    maxViews: "",
  });
  const [alias, setAlias] = useState(() => generateCustomId());
  const [generatedLink, setGeneratedLink] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && ((files && files.length > 0) || (folders && folders.length > 0))) {
      const fileCount = files ? files.length : 0;
      const folderCount = folders ? folders.length : 0;
      const totalCount = fileCount + folderCount;

      let default名称 = "";
      if (totalCount === 1) {
        if (fileCount === 1 && files) {
          default名称 = files[0].name.split(".")[0];
        } else if (folderCount === 1 && folders) {
          default名称 = folders[0].name;
        }
      } else {
        const items = [];
        if (fileCount > 0) items.push(`${fileCount} files`);
        if (folderCount > 0) items.push(`${folderCount} folders`);
        default名称 = `${items.join(" and ")} shared`;
      }

      setFormData({
        name: default名称,
        description: "",
        password: "",
        expiresAt: "",
        is密码Protected: false,
        maxViews: "",
      });
      setAlias(generateCustomId());
      setStep("create");
      set分享Id(null);
      setGeneratedLink("");
    }
  }, [isOpen, files, folders]);

  const getAllFolderContents = async (folderId: string): Promise<{ files: string[]; folders: string[] }> => {
    try {
      const [filesResponse, foldersResponse] = await Promise.all([listFiles(), listFolders()]);

      const allFiles = filesResponse.data.files || [];
      const allFolders = foldersResponse.data.folders || [];

      const collectContents = (parentId: string): { files: string[]; folders: string[] } => {
        const folderFiles = allFiles.filter((f: any) => f.folderId === parentId).map((f: any) => f.id);

        const subFolders = allFolders.filter((f: any) => f.parentId === parentId);
        const subFolderIds = subFolders.map((f: any) => f.id);

        let allSubFiles: string[] = [...folderFiles];
        let allSubFolders: string[] = [...subFolderIds];

        subFolders.forEach((subFolder: any) => {
          const subContents = collectContents(subFolder.id);
          allSubFiles = [...allSubFiles, ...subContents.files];
          allSubFolders = [...allSubFolders, ...subContents.folders];
        });

        return { files: allSubFiles, folders: allSubFolders };
      };

      return collectContents(folderId);
    } catch (error) {
      console.error("Error getting folder contents:", error);
      return { files: [], folders: [] };
    }
  };

  const handle创建分享 = async () => {
    const fileCount = files ? files.length : 0;
    const folderCount = folders ? folders.length : 0;

    if (fileCount === 0 && folderCount === 0) return;

    try {
      setIsLoading(true);

      let allFilesTo分享: string[] = files ? files.map((f) => f.id) : [];
      let allFoldersTo分享: string[] = folders ? folders.map((f) => f.id) : [];

      if (folders && folders.length > 0) {
        for (const folder of folders) {
          const folderContents = await getAllFolderContents(folder.id);
          allFilesTo分享 = [...allFilesTo分享, ...folderContents.files];
          allFoldersTo分享 = [...allFoldersTo分享, ...folderContents.folders];
        }
      }

      const shareResponse = await create分享({
        name: formData.name,
        description: formData.description || undefined,
        password: formData.is密码Protected ? formData.password : undefined,
        expiration: formData.expiresAt ? new Date(formData.expiresAt).toISOString() : undefined,
        maxViews: formData.maxViews ? parseInt(formData.maxViews) : undefined,
        files: allFilesTo分享,
        folders: allFoldersTo分享,
      });

      const new分享Id = shareResponse.data.share.id;
      set分享Id(new分享Id);

      toast.success(t("create分享.success"));
      setStep("link");
    } catch {
      toast.error(t("create分享.error"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateLink = async () => {
    if (!shareId) return;

    try {
      setIsLoading(true);
      await create分享Alias(shareId, { alias });
      const link = `${window.location.origin}/s/${alias}`;
      setGeneratedLink(link);
      toast.success(t("generate分享Link.success"));
    } catch {
      toast.error(t("generate分享Link.error"));
    } finally {
      setIsLoading(false);
    }
  };

  const handle复制Link = () => {
    navigator.clipboard.writeText(generatedLink);
    toast.success(t("generate分享Link.copied"));
  };

  const downloadQRCode = () => {
    const qrCodeElement = document.getElementById("share-multiple-files-qr-code");
    if (qrCodeElement) {
      const canvas = qrCodeElement.querySelector("canvas");
      if (canvas) {
        const link = document.createElement("a");
        link.download = "share-multiple-files-qr-code.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      }
    }
  };

  const handle关闭 = () => {
    on关闭();
    setTimeout(() => {
      setStep("create");
      set分享Id(null);
      setGeneratedLink("");
      setFormData({
        name: "",
        description: "",
        password: "",
        expiresAt: "",
        is密码Protected: false,
        maxViews: "",
      });
    }, 300);
  };

  const handleSuccess = () => {
    onSuccess();
    handle关闭();
  };

  if (!files && !folders) return null;

  const filesList = files || [];
  const foldersList = folders || [];
  const allItems: BulkItem[] = [
    ...filesList.map((file) => ({
      id: file.id,
      name: file.name,
      description: file.description,
      size: file.size,
      type: "file" as const,
      createdAt: file.createdAt,
      updatedAt: file.updatedAt,
    })),
    ...foldersList.map((folder) => ({
      id: folder.id,
      name: folder.name,
      description: folder.description,
      size: folder.totalSize ? parseInt(folder.totalSize) : undefined,
      type: "folder" as const,
      createdAt: folder.createdAt,
      updatedAt: folder.updatedAt,
    })),
  ];

  const totalSize =
    filesList.reduce((sum, file) => sum + file.size, 0) +
    foldersList.reduce((sum, folder) => sum + (folder.totalSize ? parseInt(folder.totalSize) : 0), 0);
  const formatFileSize = (bytes: number) => {
    const sizes = ["B", "KB", "MB", "GB"];
    if (bytes === 0) return "0 B";
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${Math.round((bytes / Math.pow(1024, i)) * 100) / 100} ${sizes[i]}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="sm:max-w-md max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            {step === "create" ? (
              <>
                <Icon分享 size={20} />
                {t("shareMultipleFiles.title")}
              </>
            ) : (
              <>
                <IconLink size={20} />
                {t("share操作.linkTitle")}
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        <div class名称="flex-1 overflow-auto">
          {step === "create" && (
            <div class名称="space-y-4">
              <div class名称="space-y-2">
                <Label>{t("shareMultipleFiles.share名称Label")} *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t("shareMultipleFiles.share名称Placeholder")}
                  required
                />
              </div>

              <div class名称="space-y-2">
                <Label>{t("shareMultipleFiles.descriptionLabel")}</Label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder={t("shareMultipleFiles.descriptionPlaceholder")}
                />
              </div>

              <div class名称="space-y-2">
                <Label class名称="flex items-center gap-2">
                  <IconCalendar size={16} />
                  {t("create分享.expirationLabel")}
                </Label>
                <Input
                  placeholder={t("create分享.expirationPlaceholder")}
                  type="datetime-local"
                  value={formData.expiresAt}
                  onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                />
              </div>

              <div class名称="space-y-2">
                <Label class名称="flex items-center gap-2">
                  <IconEye size={16} />
                  {t("create分享.maxViewsLabel")}
                </Label>
                <Input
                  min="1"
                  placeholder={t("create分享.maxViewsPlaceholder")}
                  type="number"
                  value={formData.maxViews}
                  onChange={(e) => setFormData({ ...formData, maxViews: e.target.value })}
                />
              </div>

              <div class名称="flex items-center gap-2">
                <Switch
                  checked={formData.is密码Protected}
                  onCheckedChange={(checked) =>
                    setFormData({
                      ...formData,
                      is密码Protected: checked,
                      password: "",
                    })
                  }
                  id="password-protection"
                />
                <Label htmlFor="password-protection" class名称="flex items-center gap-2">
                  <IconLock size={16} />
                  {t("create分享.passwordProtection")}
                </Label>
              </div>

              {formData.is密码Protected && (
                <div class名称="space-y-2">
                  <Label>{t("create分享.passwordLabel")}</Label>
                  <Input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder={t("create分享.passwordLabel")}
                  />
                </div>
              )}

              <div class名称="space-y-2">
                <Label>{t("shareMultipleFiles.itemsTo分享", { count: allItems.length })}</Label>
                <ScrollArea class名称="h-32 w-full rounded-md border p-2 bg-muted/30">
                  <div class名称="space-y-1">
                    {allItems.map((item) => {
                      const isFolder = item.type === "folder";
                      const { icon: FileIcon, color } = isFolder
                        ? { icon: IconFolder, color: "text-primary" }
                        : getFileIcon(item.name);

                      return (
                        <div key={item.id} class名称="flex justify-between items-center text-sm">
                          <div class名称="flex items-center gap-2 truncate flex-1">
                            <FileIcon class名称={`h-4 w-4 ${color} flex-shrink-0`} />
                            <span class名称="truncate">{item.name}</span>
                          </div>
                          <span class名称="text-muted-foreground ml-2">
                            {item.size ? formatFileSize(item.size) : "—"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
                <p class名称="text-xs text-muted-foreground">
                  Total size: {formatFileSize(totalSize)} ({filesList.length} files, {foldersList.length} folders)
                </p>
              </div>
            </div>
          )}

          {step === "link" && (
            <div class名称="space-y-4">
              {!generatedLink ? (
                <>
                  <p class名称="text-sm text-muted-foreground">{t("share操作.link描述File")}</p>
                  <div class名称="space-y-2">
                    <Label>{t("share操作.aliasLabel")}</Label>
                    <Input
                      placeholder={t("share操作.aliasPlaceholder")}
                      value={alias}
                      onChange={(e) => setAlias(e.target.value)}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div class名称="flex flex-col items-center justify-center">
                    <div class名称="p-4 bg-white rounded-lg">
                      <svg style={{ display: "none" }} /> {/* For SSR safety */}
                      <QRCode
                        id="share-multiple-files-qr-code"
                        value={generatedLink}
                        size={250}
                        level="H"
                        fgColor="#000000"
                        bgColor="#FFFFFF"
                      />
                    </div>
                  </div>
                  <p class名称="text-sm text-muted-foreground">{t("share操作.linkReady")}</p>
                  <div class名称="flex gap-2">
                    <Input readOnly value={generatedLink} class名称="flex-1" />
                    <Button variant="outline" size="icon" onClick={handle复制Link} title={t("share操作.copyLink")}>
                      <Icon复制 class名称="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          {step === "create" && (
            <>
              <Button variant="outline" onClick={handle关闭}>
                {t("common.cancel")}
              </Button>
              <Button
                disabled={
                  isLoading || !formData.name.trim() || (formData.is密码Protected && !formData.password.trim())
                }
                onClick={handle创建分享}
              >
                {isLoading ? <div class名称="animate-spin">⠋</div> : t("shareMultipleFiles.create")}
              </Button>
            </>
          )}

          {step === "link" && !generatedLink && (
            <>
              <Button variant="outline" onClick={() => setStep("create")}>
                {t("common.back")}
              </Button>
              <Button disabled={!alias || isLoading} onClick={handleGenerateLink}>
                {isLoading ? <div class名称="animate-spin">⠋</div> : t("share操作.generateLink")}
              </Button>
            </>
          )}

          {step === "link" && generatedLink && (
            <>
              <Button variant="outline" onClick={handleSuccess}>
                {t("common.close")}
              </Button>
              <Button onClick={downloadQRCode}>
                <Icon下载 class名称="h-4 w-4" />
                {t("qrCodeModal.download")}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
