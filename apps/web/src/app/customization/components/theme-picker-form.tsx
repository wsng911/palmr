"use client";

import { useState } from "react";
import { IconChevronDown, IconChevronUp, IconDeviceLaptop, IconMoon, IconSun, IconSunMoon } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const THEME_OPTIONS = [
  { name: "System", value: "system", icon: IconDeviceLaptop, description: "Follow system preference" },
  { name: "Light", value: "light", icon: IconSun, description: "Always light mode" },
  { name: "Dark", value: "dark", icon: IconMoon, description: "Always dark mode" },
];

export function ThemePickerForm() {
  const t = useTranslations();
  const { theme, setTheme } = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleThemeSelect = (themeValue: string) => {
    setTheme(themeValue);
  };

  const resetToDefault = () => {
    setTheme("system");
  };

  return (
    <Card class名称="p-6 gap-0">
      <CardHeader
        class名称="flex flex-row items-center justify-between cursor-pointer p-0"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div class名称="flex flex-row items-center gap-8">
          <IconSunMoon class名称="text-xl text-muted-foreground" />
          <div class名称="flex flex-col gap-1">
            <h2 class名称="text-xl font-semibold">{t("customization.theme.title")}</h2>
            <p class名称="text-sm text-muted-foreground">{t("customization.theme.description")}</p>
          </div>
        </div>
        {isCollapsed ? (
          <IconChevronDown class名称="text-muted-foreground" />
        ) : (
          <IconChevronUp class名称="text-muted-foreground" />
        )}
      </CardHeader>
      <CardContent class名称={`${isCollapsed ? "hidden" : "block"} px-0`}>
        <Separator class名称="my-6" />
        <div class名称="flex flex-col gap-6">
          <div class名称="space-y-2 mb-3">
            <Label class名称="text-sm font-medium mb-6">{t("customization.theme.selectTheme")}</Label>
            <div class名称="grid grid-cols-3 gap-4">
              {THEME_OPTIONS.map((themeOption) => {
                const IconComponent = themeOption.icon;
                return (
                  <button
                    key={themeOption.value}
                    onClick={() => handleThemeSelect(themeOption.value)}
                    class名称={`relative p-4 rounded-xl border-2 transition-all hover:shadow-md text-center group ${
                      theme === themeOption.value
                        ? "border-primary ring-2 ring-primary ring-offset-2 bg-primary/5"
                        : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 hover:bg-muted/30"
                    }`}
                    type="button"
                  >
                    <div class名称="flex flex-col items-center gap-3">
                      <div class名称="flex flex-col items-center gap-2">
                        <IconComponent class名称="w-6 h-6 text-muted-foreground" />
                        <span class名称="font-medium text-base">{themeOption.name}</span>
                        <span class名称="text-xs text-muted-foreground">{themeOption.description}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p class名称="text-xs text-muted-foreground ml-1 mt-6">{t("customization.theme.available描述")}</p>
        </div>
        <div class名称="flex justify-between items-center mt-4">
          <div class名称="flex"></div>
          <div class名称="flex">
            <Button variant="outline" onClick={resetToDefault} class名称="text-sm">
              {t("customization.theme.reset")}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
