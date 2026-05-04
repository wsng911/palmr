import Link from "next/link";
import { IconLayout仪表盘, IconUser } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";

export function ProfileHeader() {
  const t = useTranslations();

  return (
    <div class名称="flex flex-col gap-4">
      <div class名称="flex flex-row items-center gap-2">
        <IconUser size={20} />
        <h1 class名称="text-2xl font-bold">{t("profile.header.title")}</h1>
      </div>
      <Separator />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard" class名称="flex items-center">
                <IconLayout仪表盘 size={20} class名称="mr-1" />
                {t("navigation.dashboard")}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span class名称="flex items-center gap-1">
              <IconUser size={20} /> {t("profile.header.title")}
            </span>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
