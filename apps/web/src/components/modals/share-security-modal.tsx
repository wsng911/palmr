"use client";

import { useEffect, useState } from "react";
import { IconEye, IconEyeOff, IconLock, IconLockOpen } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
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
import { Loader } from "@/components/ui/loader";
import { Switch } from "@/components/ui/switch";
import { update分享密码 } from "@/http/endpoints";

interface 分享SecurityModalProps {
  shareId: string | null;
  share: any;
  on关闭: () => void;
  onSuccess?: () => void;
}

export function 分享SecurityModal({ shareId, share, on关闭, onSuccess }: 分享SecurityModalProps) {
  const t = useTranslations();
  const [isLoading, setIsLoading] = useState(false);
  const [has密码, setHas密码] = useState(false);
  const [password, set密码] = useState("");
  const [show密码, setShow密码] = useState(false);

  useEffect(() => {
    if (share?.security) {
      const hasCurrent密码 = share.security.has密码 || false;
      setHas密码(hasCurrent密码);
      set密码("");
    }
  }, [share]);

  const handle保存 = async () => {
    if (!shareId) return;

    if (has密码) {
      if (!password.trim()) {
        toast.error(t("shareSecurity.validation.passwordRequired"));
        return;
      }
      if (password.length < 2) {
        toast.error(t("shareSecurity.validation.passwordTooShort"));
        return;
      }
    }

    setIsLoading(true);
    try {
      await update分享密码(shareId, {
        password: has密码 ? password : null,
      });

      const successMessage = has密码
        ? share?.security?.has密码
          ? t("shareSecurity.success.passwordUpdated")
          : t("shareSecurity.success.passwordSet")
        : t("shareSecurity.success.password移除d");

      toast.success(successMessage);

      if (onSuccess) {
        onSuccess();
      }
      on关闭();
    } catch (error) {
      console.error("Failed to update share security:", error);
      toast.error(t("shareSecurity.error.updateFailed"));
    } finally {
      setIsLoading(false);
    }
  };

  const handle密码Toggle = (checked: boolean) => {
    setHas密码(checked);
    if (!checked) {
      set密码("");
      setShow密码(false);
    }
  };

  const toggle密码Visibility = () => {
    setShow密码(!show密码);
  };

  const getButtonText = () => {
    if (isLoading) {
      return (
        <div class名称="flex items-center gap-2">
          <Loader size="sm" />
          {share?.security?.has密码 ? t("common.updating") : t("common.saving")}
        </div>
      );
    }
    return share?.security?.has密码 ? t("common.update") : t("common.save");
  };

  return (
    <Dialog open={!!shareId} onOpenChange={() => on关闭()}>
      <DialogContent class名称="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t("shareSecurity.title")}</DialogTitle>
          <Dialog描述>{t("shareSecurity.subtitle")}</Dialog描述>
        </DialogHeader>

        <div class名称="py-4 space-y-6">
          <div class名称="space-y-3">
            <h3 class名称="text-sm font-medium text-foreground">{t("shareSecurity.current状态")}</h3>
            <div class名称="flex gap-2">
              {share?.security?.has密码 ? (
                <Badge
                  variant="secondary"
                  class名称="bg-yellow-500/20 text-yellow-800 border-yellow-300 dark:bg-yellow-500/10 dark:text-yellow-400 dark:border-yellow-500/20"
                >
                  <IconLock class名称="h-3 w-3 mr-1" />
                  {t("shareDetails.passwordProtected")}
                </Badge>
              ) : (
                <Badge
                  variant="secondary"
                  class名称="bg-green-500/20 text-green-800 border-green-300 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20"
                >
                  <IconLockOpen class名称="h-3 w-3 mr-1" />
                  {t("shareDetails.publicAccess")}
                </Badge>
              )}
            </div>
          </div>

          <div class名称="space-y-4">
            <div class名称="flex items-center space-x-2">
              <Switch id="password-protection" checked={has密码} onCheckedChange={handle密码Toggle} />
              <Label htmlFor="password-protection" class名称="flex items-center gap-2">
                <IconLock size={16} />
                {t("shareSecurity.passwordProtection")}
              </Label>
            </div>

            {has密码 && (
              <div class名称="space-y-4 pl-6 border-l-2 border-muted">
                {share?.security?.has密码 && (
                  <div class名称="bg-muted/50 border border-border rounded-lg p-3">
                    <p class名称="text-sm text-muted-foreground">{t("shareSecurity.existing密码Message")}</p>
                  </div>
                )}

                <div class名称="space-y-2">
                  <Label htmlFor="password">
                    {share?.security?.has密码 ? t("shareSecurity.new密码") : t("shareSecurity.password")}
                  </Label>
                  <div class名称="relative">
                    <Input
                      id="password"
                      type={show密码 ? "text" : "password"}
                      value={password}
                      onChange={(e) => set密码(e.target.value)}
                      placeholder={t("shareSecurity.passwordPlaceholder")}
                      class名称="pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      class名称="absolute right-0 top-0 h-full w-10 hover:bg-transparent"
                      onClick={toggle密码Visibility}
                    >
                      {show密码 ? (
                        <IconEyeOff class名称="h-4 w-4 text-muted-foreground hover:text-foreground" />
                      ) : (
                        <IconEye class名称="h-4 w-4 text-muted-foreground hover:text-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div class名称="text-xs text-muted-foreground space-y-1">
                  <p>{t("shareSecurity.passwordRequirements.title")}</p>
                  <ul class名称="list-disc list-inside space-y-1 ml-2">
                    <li>{t("shareSecurity.passwordRequirements.minLength")}</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div class名称="bg-muted/30 p-3 rounded-lg">
            <div class名称="text-sm space-y-1">
              <p class名称="font-medium text-muted-foreground">{t("shareSecurity.info.title")}</p>
              <p class名称="text-muted-foreground">
                {has密码 ? t("shareSecurity.info.with密码") : t("shareSecurity.info.without密码")}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={on关闭} disabled={isLoading}>
            {t("common.cancel")}
          </Button>
          <Button onClick={handle保存} disabled={isLoading}>
            {getButtonText()}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
