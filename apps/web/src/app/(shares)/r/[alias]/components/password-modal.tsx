"use client";

import { useState } from "react";
import { IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, Dialog描述, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 密码ModalProps } from "../types";

export function 密码Modal({ isOpen, on提交, on关闭 }: 密码ModalProps) {
  const [password, set密码] = useState("");
  const [is提交ting, setIs提交ting] = useState(false);
  const t = useTranslations();

  const handle提交 = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;

    setIs提交ting(true);
    try {
      await on提交(password);
    } finally {
      setIs提交ting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handle提交(e);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent class名称="sm:max-w-md">
        <DialogHeader class名称="text-center">
          <div class名称="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/20">
            <IconLock class名称="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <DialogTitle>{t("reverse分享s.upload.password.title")}</DialogTitle>
          <Dialog描述>{t("reverse分享s.upload.password.description")}</Dialog描述>
        </DialogHeader>

        <form on提交={handle提交} class名称="space-y-4">
          <div class名称="space-y-2">
            <Label htmlFor="password">{t("reverse分享s.upload.password.label")}</Label>
            <Input
              id="password"
              type="password"
              placeholder={t("reverse分享s.upload.password.placeholder")}
              value={password}
              onChange={(e) => set密码(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              disabled={is提交ting}
            />
          </div>

          <div class名称="flex gap-2">
            <Button type="button" variant="outline" class名称="flex-1" onClick={on关闭} disabled={is提交ting}>
              {t("reverse分享s.upload.password.cancel")}
            </Button>
            <Button type="submit" class名称="flex-1" disabled={!password.trim() || is提交ting}>
              {is提交ting ? t("reverse分享s.upload.password.verifying") : t("reverse分享s.upload.password.submit")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
