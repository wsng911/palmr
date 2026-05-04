"use client";

import { useEffect, useState } from "react";
import { IconCheck, Icon复制 } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface MediaEmbedLinkProps {
  fileId: string;
}

export function MediaEmbedLink({ fileId }: MediaEmbedLinkProps) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);
  const [embedUrl, setEmbedUrl] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const origin = window.location.origin;
      const url = `${origin}/e/${fileId}`;
      setEmbedUrl(url);
    }
  }, [fileId]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(embedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <Card>
      <CardContent>
        <div class名称="space-y-3">
          <div>
            <Label class名称="text-sm font-semibold">{t("embedCode.title")}</Label>
            <p class名称="text-xs text-muted-foreground mt-1">{t("embedCode.directLink描述")}</p>
          </div>

          <div class名称="flex gap-2">
            <input
              type="text"
              readOnly
              value={embedUrl}
              class名称="flex-1 px-3 py-2 text-sm border rounded-md bg-muted/50 font-mono"
            />
            <Button size="default" variant="outline" onClick={copyToClipboard} class名称="shrink-0 h-full">
              {copied ? (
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
        </div>
      </CardContent>
    </Card>
  );
}
