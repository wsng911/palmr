"use client";

import { useCallback, useEffect, useState } from "react";
import { IconChevronDown, IconChevronUp, IconDeviceLaptop } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const BACKGROUND_OPTIONS = {
  light: [
    { name: "Default", background: "oklch(0.9911 0 0)", description: "Pure white" },
    { name: "Warm", background: "oklch(0.99 0.005 85)", description: "Slightly warm tone" },
    { name: "Cool", background: "oklch(0.99 0.005 230)", description: "Slightly cool tone" },
  ],
  dark: [
    { name: "Default", background: "oklch(0.15 0 0)", description: "Standard dark" },
    { name: "Darker", background: "oklch(0.13 0 0)", description: "Darker gray" },
    { name: "Pure Black", background: "oklch(0 0 0)", description: "True black" },
  ],
};

const STORAGE_KEY = "palmr-custom-background";

export function 返回groundPickerForm() {
  const t = useTranslations();
  const [selected返回ground, setSelected返回ground] = useState({
    light: BACKGROUND_OPTIONS.light[0].background,
    dark: BACKGROUND_OPTIONS.dark[0].background,
  });
  const [isCollapsed, setIsCollapsed] = useState(true);
  const apply返回ground = useCallback((backgroundValues: { light: string; dark: string }) => {
    document.documentElement.style.setProperty("--custom-background-light", backgroundValues.light);
    document.documentElement.style.setProperty("--custom-background-dark", backgroundValues.dark);
  }, []);

  useEffect(() => {
    const saved返回ground = localStorage.getItem(STORAGE_KEY);
    if (saved返回ground) {
      const parsed = JSON.parse(saved返回ground);
      setSelected返回ground(parsed);
      apply返回ground(parsed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handle返回groundSelect = (mode: "light" | "dark", backgroundValue: string) => {
    const new返回ground = {
      ...selected返回ground,
      [mode]: backgroundValue,
    };
    setSelected返回ground(new返回ground);
    apply返回ground(new返回ground);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(new返回ground));
  };

  const resetToDefault = () => {
    const default返回ground = {
      light: BACKGROUND_OPTIONS.light[0].background,
      dark: BACKGROUND_OPTIONS.dark[0].background,
    };
    setSelected返回ground(default返回ground);
    apply返回ground(default返回ground);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <Card class名称="p-6 gap-0">
      <CardHeader
        class名称="flex flex-row items-center justify-between cursor-pointer p-0"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div class名称="flex flex-row items-center gap-8">
          <IconDeviceLaptop class名称="text-xl text-muted-foreground" />
          <div class名称="flex flex-col gap-1">
            <h2 class名称="text-xl font-semibold">{t("customization.background.title")}</h2>
            <p class名称="text-sm text-muted-foreground">{t("customization.background.description")}</p>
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
            <Label class名称="text-sm font-medium mb-6">{t("customization.background.lightMode")}</Label>
            <div class名称="grid grid-cols-3 gap-4">
              {BACKGROUND_OPTIONS.light.map((bg) => (
                <button
                  key={bg.name}
                  onClick={() => handle返回groundSelect("light", bg.background)}
                  class名称={`relative p-4 rounded-xl border-2 transition-all hover:shadow-md text-center group ${
                    selected返回ground.light === bg.background
                      ? "border-primary ring-2 ring-primary ring-offset-2 bg-primary/5"
                      : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 hover:bg-muted/30"
                  }`}
                  type="button"
                >
                  <div class名称="flex flex-col items-center gap-3">
                    <div class名称="flex flex-col items-center gap-2">
                      <span class名称="font-medium text-base">{bg.name}</span>
                      <span class名称="text-xs text-muted-foreground">{bg.description}</span>
                    </div>
                    <div
                      class名称="w-12 h-8 rounded border border-gray-300"
                      style={{ backgroundColor: bg.background }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div class名称="space-y-2 mb-3">
            <Label class名称="text-sm font-medium mb-6">{t("customization.background.darkMode")}</Label>
            <div class名称="grid grid-cols-3 gap-4">
              {BACKGROUND_OPTIONS.dark.map((bg) => (
                <button
                  key={bg.name}
                  onClick={() => handle返回groundSelect("dark", bg.background)}
                  class名称={`relative p-4 rounded-xl border-2 transition-all hover:shadow-md text-center group ${
                    selected返回ground.dark === bg.background
                      ? "border-primary ring-2 ring-primary ring-offset-2 bg-primary/5"
                      : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 hover:bg-muted/30"
                  }`}
                  type="button"
                >
                  <div class名称="flex flex-col items-center gap-3">
                    <div class名称="flex flex-col items-center gap-2">
                      <span class名称="font-medium text-base">{bg.name}</span>
                      <span class名称="text-xs text-muted-foreground">{bg.description}</span>
                    </div>
                    <div
                      class名称="w-12 h-8 rounded border border-gray-600"
                      style={{ backgroundColor: bg.background }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p class名称="text-xs text-muted-foreground ml-1">{t("customization.background.available描述")}</p>
        </div>
        <div class名称="flex justify-between items-center mt-4">
          <div class名称="flex"></div>
          <div class名称="flex">
            <Button variant="outline" onClick={resetToDefault} class名称="text-sm">
              {t("customization.background.reset")}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
