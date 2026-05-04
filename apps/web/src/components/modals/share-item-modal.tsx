"use client";

import { useEffect, useState } from "react";
import { IconCalendar, Icon复制, Icon下载, IconEye, IconLink, IconLock, Icon分享 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import QRCode from "react-qr-code";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { create分享, create分享Alias, listFiles, listFolders } from "@/http/endpoints";
import { customNanoid } from "@/lib/utils";

interface File {
  id: string;
  name: string;
  description?: string;
  size: number;
  object名称: string;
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
}

interface 分享ItemModalProps {
  isOpen: boolean;
  file?: File | null;
  folder?: Folder | null;
  on关闭: () => void;
  onSuccess: () => void;
}

const generateCustomId = () => customNanoid(10, "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");

export function 分享ItemModal({ isOpen, file, folder, on关闭, onSuccess }: 分享ItemModalProps) {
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

  const item = file || folder;
  const itemType = file ? "file" : "folder";

  useEffect(() => {
    if (isOpen && item) {
      const base名称 = file ? file.name.split(".")[0] : folder!.name;
      setFormData({
        name: base名称,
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
  }, [isOpen, item, file, folder]);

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
    if (!item) return;

    try {
      setIsLoading(true);

      let filesTo分享: string[] = [];
      let foldersTo分享: string[] = [];

      if (file) {
        filesTo分享 = [file.id];
      } else if (folder) {
        const folderContents = await getAllFolderContents(folder.id);
        filesTo分享 = folderContents.files;
        foldersTo分享 = [folder.id, ...folderContents.folders];
      }

      const shareResponse = await create分享({
        name: formData.name,
        description: formData.description || undefined,
        password: formData.is密码Protected ? formData.password : undefined,
        expiration: formData.expiresAt ? new Date(formData.expiresAt).toISOString() : undefined,
        maxViews: formData.maxViews ? parseInt(formData.maxViews) : undefined,
        files: filesTo分享,
        folders: foldersTo分享,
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

    setFormData({
      name: "",
      description: "",
      password: "",
      expiresAt: "",
      is密码Protected: false,
      maxViews: "",
    });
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
    const canvas = document.getElementById("share-item-qr-code") as HTMLCanvasElement;
    if (canvas) {
      const link = document.createElement("a");
      link.download = `share-${itemType}-qr-code.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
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

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="max-w-md">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            {step === "create" ? (
              <>
                <Icon分享 size={20} />
                {itemType === "file" ? t("share操作.fileTitle") : t("share操作.folderTitle")}
              </>
            ) : (
              <>
                <IconLink size={20} />
                {t("share操作.linkTitle")}
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {step === "create" && (
          <div class名称="flex flex-col gap-4">
            <div class名称="space-y-2">
              <Label>{t("create分享.nameLabel")}</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={t("create分享.namePlaceholder")}
              />
            </div>

            <div class名称="space-y-2">
              <Label>{t("create分享.descriptionLabel")}</Label>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder={t("create分享.descriptionPlaceholder")}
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
          </div>
        )}

        {step === "link" && (
          <div class名称="space-y-4">
            {!generatedLink ? (
              <>
                <p class名称="text-sm text-muted-foreground">
                  {itemType === "file"
                    ? t("share操作.link描述File")
                    : t("share操作.link描述Folder")}
                </p>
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
                      id="share-item-qr-code"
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
                  <Button size="icon" variant="outline" onClick={handle复制Link} title={t("share操作.copyLink")}>
                    <Icon复制 class名称="h-4 w-4" />
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        <DialogFooter>
          {step === "create" && (
            <>
              <Button variant="outline" onClick={handle关闭}>
                {t("common.cancel")}
              </Button>
              <Button disabled={isLoading || !formData.name.trim()} onClick={handle创建分享}>
                {isLoading ? <div class名称="animate-spin">⠋</div> : t("create分享.create")}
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
