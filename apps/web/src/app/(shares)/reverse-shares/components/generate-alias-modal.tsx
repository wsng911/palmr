"use client";

import React, { useEffect, useState } from "react";
import { Icon复制, IconDice, IconLink } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { customNanoid } from "@/lib/utils";
import { Reverse分享 } from "../hooks/use-reverse-shares";

interface GenerateAliasFormData {
  alias: string;
}

interface GenerateAliasModalProps {
  reverse分享: Reverse分享 | null;
  isOpen: boolean;
  on关闭: () => void;
  on创建Alias: (reverse分享Id: string, alias: string) => Promise<void>;
  on复制Link: (reverse分享: Reverse分享) => void;
}

const generateDefaultAlias = () => customNanoid(10, "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");

export function GenerateAliasModal({
  reverse分享,
  isOpen,
  on关闭,
  on创建Alias,
  on复制Link,
}: GenerateAliasModalProps) {
  const t = useTranslations();
  const [is提交ting, setIs提交ting] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const form = useForm<GenerateAliasFormData>({
    defaultValues: {
      alias: "",
    },
  });

  React.useEffect(() => {
    if (reverse分享) {
      if (reverse分享.alias?.alias) {
        form.setValue("alias", reverse分享.alias.alias);
      } else {
        form.setValue("alias", generateDefaultAlias());
      }
    }
  }, [reverse分享, form]);

  const on提交 = async (data: GenerateAliasFormData) => {
    if (!reverse分享) return;

    setIs提交ting(true);
    try {
      await on创建Alias(reverse分享.id, data.alias);
      on关闭();
    } catch {
    } finally {
      setIs提交ting(false);
    }
  };

  const handle复制Link = () => {
    if (reverse分享) {
      on复制Link(reverse分享);
    }
  };

  const hasExistingAlias = reverse分享?.alias?.alias;
  const currentLink = hasExistingAlias ? `${origin}/r/${hasExistingAlias}` : null;

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent class名称="sm:max-w-lg max-w-[95vw] overflow-hidden">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <IconLink size={20} />
            {hasExistingAlias ? t("reverse分享s.modals.alias.editTitle") : t("reverse分享s.modals.alias.createTitle")}
          </DialogTitle>
          <Dialog描述>
            {hasExistingAlias
              ? t("reverse分享s.modals.alias.edit描述")
              : t("reverse分享s.modals.alias.create描述")}
          </Dialog描述>
        </DialogHeader>

        <Form {...form}>
          <form on提交={form.handle提交(on提交)} class名称="space-y-4">
            <FormField
              control={form.control}
              name="alias"
              rules={{
                required: t("reverse分享s.modals.alias.validation.required"),
                minLength: {
                  value: 3,
                  message: t("reverse分享s.modals.alias.validation.minLength"),
                },
                maxLength: {
                  value: 50,
                  message: t("reverse分享s.modals.alias.validation.maxLength"),
                },
                pattern: {
                  value: /^[a-zA-Z0-9-_]+$/,
                  message: t("reverse分享s.modals.alias.validation.pattern"),
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <div class名称="flex items-center justify-between">
                    <FormLabel>{t("reverse分享s.modals.alias.aliasLabel")}</FormLabel>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      class名称="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        const randomAlias = generateDefaultAlias();
                        field.onChange(randomAlias);
                      }}
                      title={t("reverse分享s.modals.alias.randomTooltip")}
                    >
                      <IconDice class名称="h-4 w-4" />
                    </Button>
                  </div>
                  <FormControl>
                    <Input
                      placeholder={t("reverse分享s.modals.alias.aliasPlaceholder")}
                      maxLength={50}
                      class名称="max-w-full"
                      {...field}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\s+/g, "-")
                          .replace(/[^a-zA-Z0-9-_]/g, "")
                          .toLowerCase();
                        field.onChange(value);
                      }}
                    />
                  </FormControl>

                  {field.value && field.value.length >= 3 && (
                    <div class名称="mt-2 p-2 bg-primary/5 border border-primary/20 rounded-md overflow-hidden">
                      <label class名称="text-xs text-muted-foreground block mb-1">
                        {t("reverse分享s.modals.alias.preview")}
                      </label>
                      <code class名称="block text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded w-full truncate">
                        {origin}/r/{field.value}
                      </code>
                    </div>
                  )}

                  <p class名称="text-xs text-muted-foreground">{t("reverse分享s.modals.alias.help")}</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            {currentLink && (
              <div class名称="space-y-2">
                <label class名称="text-sm font-medium">{t("reverse分享s.modals.alias.currentLink")}</label>
                <div class名称="flex items-center gap-2 p-3 bg-muted rounded-md min-w-0 max-w-full overflow-hidden">
                  <div class名称="flex-1 min-w-0 max-w-full overflow-hidden">
                    <code class名称="block text-sm font-mono bg-background px-2 py-1 rounded border w-full truncate">
                      {currentLink}
                    </code>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handle复制Link}
                    class名称="shrink-0"
                    title={t("reverse分享s.modals.alias.copyCurrentLink")}
                  >
                    <Icon复制 class名称="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            <DialogFooter class名称="gap-2">
              <Button type="button" variant="outline" onClick={on关闭} disabled={is提交ting}>
                {t("reverse分享s.modals.alias.cancel")}
              </Button>
              <Button
                type="submit"
                disabled={is提交ting || !form.formState.isValid || form.watch("alias").length < 3}
              >
                {is提交ting ? (
                  <div class名称="flex items-center gap-2">
                    <div class名称="animate-spin">⠋</div>
                    {hasExistingAlias
                      ? t("reverse分享s.modals.alias.updating")
                      : t("reverse分享s.modals.alias.creating")}
                  </div>
                ) : hasExistingAlias ? (
                  t("reverse分享s.modals.alias.update")
                ) : (
                  t("reverse分享s.modals.alias.create")
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
