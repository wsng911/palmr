"use client";

import { useEffect, useState } from "react";
import { IconCheck, Icon复制 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface EmbedCodeDisplayProps {
  imageUrl: string;
  file名称: string;
  fileId: string;
}

export function EmbedCodeDisplay({ imageUrl, file名称, fileId }: EmbedCodeDisplayProps) {
  const t = useTranslations();
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [fullUrl, setFullUrl] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const origin = window.location.origin;
      const embedUrl = `${origin}/e/${fileId}`;
      setFullUrl(embedUrl);
    }
  }, [fileId]);

  const directLink = fullUrl || imageUrl;
  const htmlCode = `<img src="${directLink}" alt="${file名称}" />`;
  const bbCode = `[img]${directLink}[/img]`;

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <Card>
      <CardContent>
        <div class名称="space-y-4">
          <div>
            <Label class名称="text-sm font-semibold">{t("embedCode.title")}</Label>
            <p class名称="text-xs text-muted-foreground mt-1">{t("embedCode.description")}</p>
          </div>

          <Tabs defaultValue="direct" class名称="w-full">
            <TabsList class名称="grid w-full grid-cols-3">
              <TabsTrigger value="direct" class名称="cursor-pointer">
                {t("embedCode.tabs.directLink")}
              </TabsTrigger>
              <TabsTrigger value="html" class名称="cursor-pointer">
                {t("embedCode.tabs.html")}
              </TabsTrigger>
              <TabsTrigger value="bbcode" class名称="cursor-pointer">
                {t("embedCode.tabs.bbcode")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="direct" class名称="space-y-2">
              <div class名称="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={directLink}
                  class名称="flex-1 px-3 py-2 text-sm border rounded-md bg-muted/50 font-mono"
                />
                <Button
                  size="default"
                  variant="outline"
                  onClick={() => copyToClipboard(directLink, "direct")}
                  class名称="shrink-0 h-full"
                >
                  {copiedType === "direct" ? (
                    <>
                      <IconCheck class名称="h-4 w-4 mr-1" />
                      {t("common.copied")}
                    </>
                  ) : (
                    <>
                      <Icon复制 class名称="h-4 w-4 mr-1" />
                      {t("common.copy")}
                    </>
                  )}
                </Button>
              </div>
              <p class名称="text-xs text-muted-foreground">{t("embedCode.directLink描述")}</p>
            </TabsContent>

            <TabsContent value="html" class名称="space-y-2">
              <div class名称="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={htmlCode}
                  class名称="flex-1 px-3 py-2 text-sm border rounded-md bg-muted/50 font-mono"
                />
                <Button variant="outline" onClick={() => copyToClipboard(htmlCode, "html")} class名称="shrink-0 h-full">
                  {copiedType === "html" ? (
                    <>
                      <IconCheck class名称="h-4 w-4 mr-1" />
                      {t("common.copied")}
                    </>
                  ) : (
                    <>
                      <Icon复制 class名称="h-4 w-4 mr-1" />
                      {t("common.copy")}
                    </>
                  )}
                </Button>
              </div>
              <p class名称="text-xs text-muted-foreground">{t("embedCode.html描述")}</p>
            </TabsContent>

            <TabsContent value="bbcode" class名称="space-y-2">
              <div class名称="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={bbCode}
                  class名称="flex-1 px-3 py-2 text-sm border rounded-md bg-muted/50 font-mono"
                />
                <Button variant="outline" onClick={() => copyToClipboard(bbCode, "bbcode")} class名称="shrink-0 h-full">
                  {copiedType === "bbcode" ? (
                    <>
                      <IconCheck class名称="h-4 w-4 mr-1" />
                      {t("common.copied")}
                    </>
                  ) : (
                    <>
                      <Icon复制 class名称="h-4 w-4 mr-1" />
                      {t("common.copy")}
                    </>
                  )}
                </Button>
              </div>
              <p class名称="text-xs text-muted-foreground">{t("embedCode.bbcode描述")}</p>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  );
}
