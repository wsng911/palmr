"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconLogout, IconPalette, Icon设置, IconUser, IconUsers } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/general/language-switcher";
import { ModeToggle } from "@/components/general/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppInfo } from "@/contexts/app-info-context";
import { useAuth } from "@/contexts/auth-context";
import { logout as logoutAPI } from "@/http/endpoints";

export function Navbar() {
  const t = useTranslations();
  const router = useRouter();
  const { user, isAdmin, logout, isAuthenticated } = useAuth();
  const { app名称, appLogo } = useAppInfo();
  const [isNavigating, setIsNavigating] = useState(false);

  const handleLogoClick = async () => {
    if (isNavigating || !isAuthenticated) return;

    try {
      setIsNavigating(true);
      router.replace("/dashboard");
    } catch (err) {
      console.error("Error navigating to dashboard:", err);
    } finally {
      setTimeout(() => setIsNavigating(false), 500);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAPI();
      logout();
      router.push("/login");
    } catch (err) {
      console.error("Error logging out:", err);
    }
  };

  return (
    <header class名称="sticky top-0 z-40 w-full border-b border-border/50 bg-background/70 backdrop-blur-sm px-6">
      <div class名称="container flex h-16 max-w-screen-xl items-center mx-auto lg:px-6">
        <div class名称="flex flex-1 items-center justify-between">
          <div class名称="flex items-center gap-3">
            <div
              onClick={handleLogoClick}
              class名称={`flex items-center gap-2 cursor-pointer transition-opacity ${
                isNavigating ? "opacity-50" : "opacity-100"
              }`}
            >
              {appLogo && <img alt={t("navbar.logoAlt")} class名称="h-8 w-8 object-contain rounded" src={appLogo} />}
              <p class名称="font-bold text-2xl">{app名称}</p>
            </div>
          </div>

          <div class名称="flex items-center gap-2 cursor-pointer">
            <LanguageSwitcher />
            <ModeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger class名称="rounded-full">
                <Avatar class名称="cursor-pointer h-10 w-10 rounded-full">
                  <AvatarImage src={user?.image as string | undefined} />
                  <AvatarFallback>{user?.first名称?.[0]}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <div class名称="flex flex-col px-2 py-1.5 gap-0.5">
                  <p class名称="font-semibold text-sm">
                    {user?.first名称} {user?.last名称}
                  </p>
                  <p class名称="font-semibold text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuItem asChild>
                  <Link href="/profile" class名称="flex items-center gap-2 cursor-pointer">
                    <IconUser class名称="h-4 w-4" />
                    {t("navbar.profile")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/customization" class名称="flex items-center gap-2 cursor-pointer">
                    <IconPalette class名称="h-4 w-4" />
                    {t("navbar.customization")}
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/settings" class名称="flex items-center gap-2 cursor-pointer">
                        <Icon设置 class名称="h-4 w-4" />
                        {t("navbar.settings")}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/users-management" class名称="flex items-center gap-2 cursor-pointer">
                        <IconUsers class名称="h-4 w-4" />
                        {t("navbar.usersManagement")}
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuItem
                  class名称="text-destructive focus:text-destructive cursor-pointer"
                  onClick={handleLogout}
                >
                  <IconLogout class名称="h-4 w-4 text-destructive" />
                  {t("navbar.logout")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
