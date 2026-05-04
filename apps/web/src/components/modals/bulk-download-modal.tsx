"use client";

import { useState } from "react";
import { Icon下载, IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface BulkItem {
  id: string;
  name: string;
  size?: number;
  type: "file" | "folder";
}

interface Bulk下载ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  on下载: (zip名称: string) => void;
  items?: BulkItem[];
}

export function Bulk下载Modal({ isOpen, on关闭, on下载, items = [] }: Bulk下载ModalProps) {
  const t = useTranslations();
  const [zip名称, setZip名称] = useState("");

  const handle关闭 = () => {
    on关闭();
    setZip名称("");
  };
  const handle提交 = (e: React.FormEvent) => {
    e.preventDefault();
    if (zip名称.trim()) {
      on下载(zip名称.trim());
      handle关闭();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称="sm:max-w-md">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <Icon下载 size={20} />
            {t("bulk下载.title")}
          </DialogTitle>
        </DialogHeader>

        <form on提交={handle提交} class名称="space-y-4">
          <div class名称="space-y-2">
            <Label htmlFor="zip名称">{t("bulk下载.zip名称Label")}</Label>
            <Input
              id="zip名称"
              value={zip名称}
              onChange={(e) => setZip名称(e.target.value)}
              placeholder={t("bulk下载.zip名称Placeholder")}
              class名称="w-full"
              autoFocus
            />
            <p class名称="text-sm text-muted-foreground">
              {t("bulk下载.description", { count: items.length })}(
              {items.filter((item) => item.type === "file").length} files,{" "}
              {items.filter((item) => item.type === "folder").length} folders)
            </p>
          </div>
        </form>

        <DialogFooter class名称="flex gap-2">
          <Button variant="outline" onClick={handle关闭}>
            <IconX class名称="h-4 w-4" />
            {t("common.cancel")}
          </Button>
          <Button onClick={handle提交} disabled={!zip名称.trim()}>
            <Icon下载 class名称="h-4 w-4" />
            {t("bulk下载.download")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
