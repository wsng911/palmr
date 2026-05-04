import { IconCloud上传, IconFolderPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import type { HeaderProps } from "../types";

export function Header({ on上传, on创建Folder }: HeaderProps) {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <h2 class名称="text-xl font-semibold">{t("files.title")}</h2>
      <div class名称="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        {on创建Folder && (
          <Button variant="outline" onClick={on创建Folder} class名称="w-full sm:w-auto">
            <IconFolderPlus class名称="h-4 w-4" />
            {t("folder操作.createFolder")}
          </Button>
        )}
        <Button variant="default" onClick={on上传} class名称="w-full sm:w-auto">
          <IconCloud上传 class名称="h-4 w-4" />
          {t("files.uploadFile")}
        </Button>
      </div>
    </div>
  );
}
