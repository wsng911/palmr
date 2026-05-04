import { IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { 密码ModalProps } from "../types";

export function 密码Modal({ isOpen, password, isError, on密码Change, on提交 }: 密码ModalProps) {
  const t = useTranslations();

  return (
    <Dialog open={isOpen} onOpenChange={() => {}} modal>
      <DialogContent>
        <DialogHeader class名称="flex flex-col gap-1">
          <DialogTitle>{t("share.password.title")}</DialogTitle>
          <div class名称="flex items-center gap-2 text-warning text-sm">
            <IconLock size={16} />
            <p>{t("share.password.protected")}</p>
          </div>
          {isError && (
            <div class名称="flex items-center gap-2 text-destructive text-sm mt-2">
              <p>{t("share.password.incorrect")}</p>
            </div>
          )}
        </DialogHeader>
        <div class名称="py-4">
          <Input
            type="password"
            value={password}
            placeholder={t("share.password.placeholder")}
            onChange={(e) => on密码Change(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && on提交()}
          />
        </div>
        <DialogFooter>
          <Button onClick={on提交}>{t("share.password.submit")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
