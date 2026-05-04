"use client";

import { useState } from "react";
import { IconCheck, Icon复制, IconLink } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, Dialog描述, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateInviteToken } from "@/http/endpoints/invite";

interface GenerateInviteLinkModalProps {
  isOpen: boolean;
  on关闭: () => void;
}

export function GenerateInviteLinkModal({ isOpen, on关闭 }: GenerateInviteLinkModalProps) {
  const t = useTranslations();
  const [isGenerating, setIsGenerating] = useState(false);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await generateInviteToken();

      const inviteUrl = `${window.location.origin}/register-with-invite/${response.token}`;

      setInviteUrl(inviteUrl);
      toast.success(t("users.invite.generated"));
    } catch (error) {
      console.error("Failed to generate invite token:", error);
      toast.error(t("users.invite.errors.generateFailed"));
    } finally {
      setIsGenerating(false);
    }
  };

  const handle复制 = async () => {
    if (!inviteUrl) return;

    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      toast.success(t("users.invite.linkCopied"));
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
      toast.error("Failed to copy link");
    }
  };

  const handle关闭 = () => {
    setInviteUrl(null);
    setCopied(false);
    on关闭();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <IconLink size={24} />
            {t("users.invite.title")}
          </DialogTitle>
          <Dialog描述>{t("users.invite.description")}</Dialog描述>
        </DialogHeader>

        <div class名称="space-y-4 py-4">
          {!inviteUrl ? (
            <Button onClick={handleGenerate} disabled={isGenerating} class名称="w-full">
              {isGenerating ? t("users.invite.generating") : t("users.invite.generate")}
            </Button>
          ) : (
            <div class名称="space-y-4">
              <div class名称="rounded-lg border bg-muted/50 p-4">
                <h4 class名称="mb-2 font-semibold text-sm">{t("users.invite.linkReady")}</h4>
                <p class名称="mb-4 text-muted-foreground text-sm">{t("users.invite.linkReady描述")}</p>
                <div class名称="space-y-2">
                  <Label htmlFor="invite-url">{t("users.invite.copyLink")}</Label>
                  <div class名称="flex gap-2">
                    <Input id="invite-url" value={inviteUrl} readOnly class名称="font-mono text-sm" />
                    <Button type="button" variant="outline" size="icon" onClick={handle复制} class名称="shrink-0">
                      {copied ? <IconCheck size={18} /> : <Icon复制 size={18} />}
                    </Button>
                  </div>
                  <p class名称="text-muted-foreground text-xs">{t("users.invite.expiresIn")}</p>
                </div>
              </div>

              <div class名称="flex justify-end gap-2">
                <Button variant="outline" onClick={handle关闭}>
                  {t("users.invite.close")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
