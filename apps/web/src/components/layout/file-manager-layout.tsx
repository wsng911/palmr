import { ReactNode } from "react";
import Link from "next/link";
import { IconLayout仪表盘 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Navbar } from "@/components/layout/navbar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { DefaultFooter } from "@/components/ui/default-footer";
import { Separator } from "@/components/ui/separator";

interface FileManagerLayoutProps {
  children: ReactNode;
  title: string;
  icon: ReactNode;
  breadcrumbLabel?: string;
  showBreadcrumb?: boolean;
}

export function FileManagerLayout({
  children,
  title,
  icon,
  breadcrumbLabel,
  showBreadcrumb = true,
}: FileManagerLayoutProps) {
  const t = useTranslations();

  return (
    <div class名称="w-full min-h-screen flex flex-col">
      <Navbar />
      <div class名称="flex-1 max-w-7xl mx-auto w-full p-6 py-8">
        <div class名称="flex flex-col gap-6">
          <div class名称="flex flex-col gap-4">
            <div class名称="flex flex-row items-center gap-2">
              {icon}
              <h1 class名称="text-2xl font-bold">{title}</h1>
            </div>
            <Separator />
            {showBreadcrumb && breadcrumbLabel && (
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
                      {icon} {breadcrumbLabel}
                    </span>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            )}
          </div>

          {children}
        </div>
      </div>
      <DefaultFooter />
    </div>
  );
}
