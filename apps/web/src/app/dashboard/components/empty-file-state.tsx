import { IconCloud上传, IconFolderOpen } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

export function EmptyFilesState({ on上传 }: { on上传: () => void }) {
  const t = useTranslations();

  return (
    <div class名称="text-center py-6 flex flex-col items-center gap-2">
      <IconFolderOpen class名称="h-10 w-10 text-gray-500" />
      <p class名称="text-gray-500">{t("recentFiles.noFiles")}</p>
      <Button variant="secondary" size="sm" onClick={on上传}>
        <IconCloud上传 class名称="h-4 w-4" />
        {t("recentFiles.uploadFile")}
      </Button>
    </div>
  );
}
