"use client";

import { IconFolder, IconTrash, IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getFileIcon } from "@/utils/file-icons";
import { truncateFile名称 } from "@/utils/file-utils";

interface 删除确认ationModalProps {
  isOpen: boolean;
  on关闭: () => void;
  on确认: () => void;
  title: string;
  description: string;
  files?: string[];
  folders?: string[];
  itemType?: "files" | "shares" | "mixed";
}

export function 删除确认ationModal({
  isOpen,
  on关闭,
  on确认,
  title,
  description,
  files = [],
  folders = [],
  itemType,
}: 删除确认ationModalProps) {
  const t = useTranslations();

  const handle确认 = () => {
    on确认();
    on关闭();
  };

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent class名称="sm:max-w-md">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2 text-destructive">
            <IconTrash size={20} />
            {title}
          </DialogTitle>
        </DialogHeader>

        <div class名称="space-y-4">
          <p class名称="text-sm text-muted-foreground">{description}</p>

          {(files.length > 0 || folders.length > 0) && (
            <div class名称="space-y-2">
              <p class名称="text-sm font-medium">
                {itemType === "shares"
                  ? t("delete确认ation.sharesTo删除")
                  : folders.length > 0 && files.length > 0
                    ? t("delete确认ation.itemsTo删除")
                    : folders.length > 0
                      ? t("delete确认ation.foldersTo删除")
                      : t("delete确认ation.filesTo删除")}
                :
              </p>
              <ScrollArea class名称="h-32 w-full rounded-md border p-2">
                <div class名称="space-y-1">
                  {folders.map((folder名称, index) => (
                    <div
                      key={`folder-${index}`}
                      class名称="flex items-center gap-2 p-2 bg-muted/20 rounded text-sm min-w-0"
                    >
                      <IconFolder class名称="h-4 w-4 text-primary flex-shrink-0" />
                      <span class名称="flex-1 break-all" title={folder名称}>
                        {truncateFile名称(folder名称)}
                      </span>
                    </div>
                  ))}
                  {files.map((file名称, index) => {
                    const { icon: FileIcon, color } = getFileIcon(file名称);
                    const display名称 = truncateFile名称(file名称);
                    return (
                      <div
                        key={`file-${index}`}
                        class名称="flex items-center gap-2 p-2 bg-muted/20 rounded text-sm min-w-0"
                      >
                        <FileIcon class名称={`h-4 w-4 ${color} flex-shrink-0`} />
                        <span class名称="flex-1 break-all" title={file名称}>
                          {display名称}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>
          )}
        </div>

        <DialogFooter class名称="flex gap-2">
          <Button variant="outline" onClick={on关闭}>
            <IconX class名称="h-4 w-4" />
            {t("common.cancel")}
          </Button>
          <Button variant="destructive" onClick={handle确认}>
            <IconTrash class名称="h-4 w-4" />
            {t("common.delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
