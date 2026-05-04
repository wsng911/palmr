import Link from "next/link";
import { IconDeviceDesktopDown, IconLayout仪表盘 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";

export function Reverse分享sHeader() {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col gap-4">
      <div class名称="flex flex-row items-center gap-2">
        <IconDeviceDesktopDown class名称="text-xl" />
        <h1 class名称="text-2xl font-bold">{t("reverse分享s.pageTitle")}</h1>
      </div>
      <Separator />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard" class名称="flex items-center">
                <IconLayout仪表盘 size={20} class名称="mr-2" />
                {t("common.dashboard")}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span class名称="flex items-center gap-2">
              <IconDeviceDesktopDown size={20} /> {t("reverse分享s.pageTitle")}
            </span>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
