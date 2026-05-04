import Link from "next/link";
import { IconLayout仪表盘, Icon设置 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";

export function 设置Header() {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col gap-4">
      <div class名称="flex flex-row items-center gap-2">
        <Icon设置 class名称="text-xl" />
        <h1 class名称="text-2xl font-bold">{t("settings.title")}</h1>
      </div>
      <Separator />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard" class名称="flex items-center">
                <IconLayout仪表盘 size={20} class名称="mr-2" />
                {t("navigation.dashboard")}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span class名称="flex items-center gap-2">
              <Icon设置 size={20} /> {t("settings.breadcrumb")}
            </span>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
