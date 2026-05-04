"use client";

import {
  IconCalendar,
  IconChevronDown,
  IconChevronUp,
  IconEye,
  IconFile,
  IconFiles,
  IconLock,
  Icon设置,
  Icon上传,
  IconUser,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form, FormControl, Form描述, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import type { 创建Reverse分享Body } from "@/http/endpoints/reverse-shares/types";
import { FileSizeInput } from "./file-size-input";
import { FileTypesTagsInput } from "./file-types-tags-input";

const DIALOG_CONFIG = {
  maxWidth: "sm:max-w-[500px] md:max-w-[650px]",
  maxHeight: "max-h-[85vh]",
  contentMaxHeight: "max-h-[calc(85vh-140px)]",
} as const;

const ICON_SIZES = {
  small: 14,
  medium: 16,
  large: 20,
} as const;

interface 创建Reverse分享FormData {
  name: string;
  description?: string;
  expiration?: string;
  maxFiles?: string;
  maxFileSize?: string;
  allowedFileTypes?: string;
  password?: string;
  pageLayout?: "DEFAULT" | "WETRANSFER";
  nameFieldRequired: "HIDDEN" | "OPTIONAL" | "REQUIRED";
  emailFieldRequired: "HIDDEN" | "OPTIONAL" | "REQUIRED";
  is密码Protected: boolean;
  hasExpiration: boolean;
  hasFileLimits: boolean;
  hasFieldRequirements: boolean;
  noFilesLimit: boolean;
  noSizeLimit: boolean;
  allFileTypes: boolean;
}

interface 创建Reverse分享ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  on创建Reverse分享: (data: 创建Reverse分享Body) => Promise<any>;
  isCreating: boolean;
}

const DEFAULT_FORM_VALUES: 创建Reverse分享FormData = {
  name: "",
  description: "",
  expiration: "",
  maxFiles: "",
  maxFileSize: "",
  allowedFileTypes: "",
  password: "",
  pageLayout: "DEFAULT",
  nameFieldRequired: "OPTIONAL",
  emailFieldRequired: "OPTIONAL",
  is密码Protected: false,
  hasExpiration: false,
  hasFileLimits: false,
  hasFieldRequirements: false,
  noFilesLimit: true,
  noSizeLimit: true,
  allFileTypes: true,
};

export function 创建Reverse分享Modal({
  isOpen,
  on关闭,
  on创建Reverse分享,
  isCreating,
}: 创建Reverse分享ModalProps) {
  const t = useTranslations();

  const form = useForm<创建Reverse分享FormData>({
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const watchedValues = {
    is密码Protected: form.watch("is密码Protected"),
    hasExpiration: form.watch("hasExpiration"),
    hasFileLimits: form.watch("hasFileLimits"),
    hasFieldRequirements: form.watch("hasFieldRequirements"),
    noFilesLimit: form.watch("noFilesLimit"),
    noSizeLimit: form.watch("noSizeLimit"),
    allFileTypes: form.watch("allFileTypes"),
  };

  const buildPayload = (formData: 创建Reverse分享FormData): 创建Reverse分享Body => {
    const payload: 创建Reverse分享Body = {
      name: formData.name,
      pageLayout: formData.pageLayout || "DEFAULT",
      nameFieldRequired: formData.nameFieldRequired,
      emailFieldRequired: formData.emailFieldRequired,
    };

    if (formData.description?.trim()) {
      payload.description = formData.description.trim();
    }

    if (formData.hasExpiration && formData.expiration) {
      payload.expiration = new Date(formData.expiration).toISOString();
    }

    if (formData.is密码Protected && formData.password?.trim()) {
      payload.password = formData.password.trim();
    }

    if (formData.hasFileLimits) {
      const maxFiles = parseInt(formData.maxFiles || "0");
      const maxFileSize = parseInt(formData.maxFileSize || "0");

      if (maxFiles > 0) {
        payload.maxFiles = maxFiles;
      }

      if (maxFileSize > 0) {
        payload.maxFileSize = maxFileSize;
      }
    }

    if (formData.allowedFileTypes?.trim()) {
      payload.allowedFileTypes = formData.allowedFileTypes.trim();
    }

    return payload;
  };

  const handle提交 = async (formData: 创建Reverse分享FormData) => {
    try {
      const payload = buildPayload(formData);
      await on创建Reverse分享(payload);
      form.reset();
    } catch {
      // Error handling is managed by the hook
    }
  };

  const handle关闭 = () => {
    form.reset();
    on关闭();
  };

  const toggleSection = (sectionKey: keyof 创建Reverse分享FormData, resetFields?: string[]) => {
    return () => {
      const currentValue = form.getValues(sectionKey) as boolean;
      const newValue = !currentValue;
      form.setValue(sectionKey, newValue);

      if (!newValue && resetFields) {
        resetFields.forEach((field) => {
          form.setValue(field as keyof 创建Reverse分享FormData, "" as any);
        });
      }
    };
  };

  const renderSectionToggle = (isExpanded: boolean, icon: React.ReactNode, label: string, onToggle: () => void) => (
    <div class名称="flex items-center gap-1">
      <Label class名称="flex items-center gap-2">
        {icon}
        {label}
      </Label>
      <Button type="button" variant="ghost" size="icon" class名称="h-6 w-6" onClick={onToggle}>
        {isExpanded ? <IconChevronUp size={ICON_SIZES.small} /> : <IconChevronDown size={ICON_SIZES.small} />}
      </Button>
    </div>
  );

  const renderCheckboxOption = (
    id: string,
    checked: boolean,
    onCheckedChange: (checked: boolean) => void,
    label: string
  ) => (
    <div class名称="flex items-center gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={onCheckedChange} />
      <label htmlFor={id} class名称="text-sm text-muted-foreground cursor-pointer">
        {label}
      </label>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={handle关闭}>
      <DialogContent class名称={`${DIALOG_CONFIG.maxWidth} ${DIALOG_CONFIG.maxHeight} overflow-hidden`}>
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <Icon上传 size={ICON_SIZES.large} />
            {t("reverse分享s.modals.create.title")}
          </DialogTitle>
          <Dialog描述>{t("reverse分享s.modals.create.description")}</Dialog描述>
        </DialogHeader>

        <div class名称={`overflow-y-auto ${DIALOG_CONFIG.contentMaxHeight} py-2`}>
          <Form {...form}>
            <form on提交={form.handle提交(handle提交)} class名称="space-y-6">
              {/* Basic Information */}
              <div class名称="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  rules={{ required: t("validation.nameRequired") }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("reverse分享s.form.name.label")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("reverse分享s.form.name.placeholder")} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("reverse分享s.form.description.label")}</FormLabel>
                      <FormControl>
                        <Textarea placeholder={t("reverse分享s.form.description.placeholder")} rows={3} {...field} />
                      </FormControl>
                      <Form描述>{t("reverse分享s.form.description.description")}</Form描述>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="pageLayout"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel class名称="flex items-center gap-2">
                        <Icon设置 size={ICON_SIZES.medium} />
                        {t("reverse分享s.form.pageLayout.label")}
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t("reverse分享s.form.pageLayout.placeholder")} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="DEFAULT">{t("reverse分享s.form.pageLayout.options.default")}</SelectItem>
                          <SelectItem value="WETRANSFER">
                            {t("reverse分享s.form.pageLayout.options.wetransfer")}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <Form描述>{t("reverse分享s.form.pageLayout.description")}</Form描述>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

              {/* Expiration 设置 */}
              <div class名称="space-y-4">
                {renderSectionToggle(
                  watchedValues.hasExpiration,
                  <IconCalendar size={ICON_SIZES.medium} />,
                  t("reverse分享s.labels.configureExpiration"),
                  toggleSection("hasExpiration")
                )}

                {watchedValues.hasExpiration && (
                  <FormField
                    control={form.control}
                    name="expiration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("reverse分享s.form.expiration.label")}</FormLabel>
                        <FormControl>
                          <Input type="datetime-local" {...field} />
                        </FormControl>
                        <Form描述>{t("reverse分享s.form.expiration.description")}</Form描述>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>

              <Separator />

              {/* 密码 Protection */}
              <div class名称="space-y-4">
                {renderSectionToggle(
                  watchedValues.is密码Protected,
                  <IconLock size={ICON_SIZES.medium} />,
                  t("reverse分享s.labels.protectWith密码"),
                  toggleSection("is密码Protected", ["password"])
                )}

                {watchedValues.is密码Protected && (
                  <FormField
                    control={form.control}
                    name="password"
                    rules={{
                      required: watchedValues.is密码Protected ? t("validation.passwordRequired") : false,
                    }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("reverse分享s.form.password.label")}</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder={t("reverse分享s.form.password.placeholder")}
                            {...field}
                          />
                        </FormControl>
                        <Form描述>{t("reverse分享s.form.password.description")}</Form描述>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>

              <Separator />

              {/* File Limits */}
              <div class名称="space-y-4">
                {renderSectionToggle(
                  watchedValues.hasFileLimits,
                  <IconFile size={ICON_SIZES.medium} />,
                  t("reverse分享s.labels.configureLimits"),
                  toggleSection("hasFileLimits", ["maxFiles", "maxFileSize", "allowedFileTypes"])
                )}

                {watchedValues.hasFileLimits && (
                  <div class名称="space-y-4">
                    <FormField
                      control={form.control}
                      name="maxFiles"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel class名称="flex items-center gap-2">
                            <IconEye size={ICON_SIZES.medium} />
                            {t("reverse分享s.form.maxFiles.label")}
                          </FormLabel>
                          <div class名称="space-y-3">
                            {renderCheckboxOption(
                              "no-files-limit-create",
                              watchedValues.noFilesLimit,
                              (checked) => {
                                form.setValue("noFilesLimit", !!checked);
                                if (checked) field.onChange("0");
                              },
                              t("reverse分享s.form.maxFiles.noLimit")
                            )}
                            {!watchedValues.noFilesLimit && (
                              <FormControl>
                                <Input
                                  type="number"
                                  min="1"
                                  placeholder={t("reverse分享s.form.maxFiles.placeholder")}
                                  {...field}
                                />
                              </FormControl>
                            )}
                          </div>
                          <Form描述 class名称="text-xs">
                            {t("reverse分享s.form.maxFiles.description")}
                          </Form描述>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="maxFileSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel class名称="flex items-center gap-2">
                            <IconFiles size={ICON_SIZES.medium} />
                            {t("reverse分享s.form.maxFileSize.label")}
                          </FormLabel>
                          <div class名称="space-y-3">
                            {renderCheckboxOption(
                              "no-size-limit-create",
                              watchedValues.noSizeLimit,
                              (checked) => {
                                form.setValue("noSizeLimit", !!checked);
                                if (checked) field.onChange("0");
                              },
                              t("reverse分享s.form.maxFileSize.noLimit")
                            )}
                            {!watchedValues.noSizeLimit && (
                              <FormControl>
                                <FileSizeInput
                                  value={field.value || ""}
                                  onChange={field.onChange}
                                  placeholder={t("reverse分享s.form.maxFileSize.placeholder")}
                                />
                              </FormControl>
                            )}
                          </div>
                          <Form描述 class名称="text-xs">
                            {t("reverse分享s.form.maxFileSize.description")}
                          </Form描述>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="allowedFileTypes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("reverse分享s.form.allowedFileTypes.label")}</FormLabel>
                          <div class名称="space-y-3">
                            {renderCheckboxOption(
                              "all-file-types-create",
                              watchedValues.allFileTypes,
                              (checked) => {
                                form.setValue("allFileTypes", !!checked);
                                if (checked) field.onChange("");
                              },
                              t("reverse分享s.form.allowedFileTypes.allTypes")
                            )}
                            {!watchedValues.allFileTypes && (
                              <FormControl>
                                <FileTypesTagsInput
                                  value={field.value ? field.value.split(",").filter(Boolean) : []}
                                  onChange={(tags) => field.onChange(tags.join(","))}
                                  placeholder="jpg png pdf docx"
                                />
                              </FormControl>
                            )}
                          </div>
                          <Form描述 class名称="text-xs">
                            {t("reverse分享s.form.allowedFileTypes.description")}
                          </Form描述>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </div>

              <Separator />

              {/* Field Requirements */}
              <div class名称="space-y-4">
                {renderSectionToggle(
                  watchedValues.hasFieldRequirements,
                  <IconUser size={ICON_SIZES.medium} />,
                  t("reverse分享s.form.fieldRequirements.title"),
                  toggleSection("hasFieldRequirements")
                )}

                {watchedValues.hasFieldRequirements && (
                  <div class名称="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 space-y-4">
                    <div class名称="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="nameFieldRequired"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel class名称="flex items-center gap-2 font-medium">
                              <IconUser size={ICON_SIZES.small} />
                              {t("reverse分享s.form.nameFieldRequired.label")}
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger class名称="bg-white dark:bg-gray-900">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="HIDDEN">
                                  <div class名称="flex items-center gap-2">
                                    <div class名称="w-2 h-2 rounded-full bg-gray-400" />
                                    {t("reverse分享s.labels.fieldOptions.hidden")}
                                  </div>
                                </SelectItem>
                                <SelectItem value="OPTIONAL">
                                  <div class名称="flex items-center gap-2">
                                    <div class名称="w-2 h-2 rounded-full bg-blue-500" />
                                    {t("reverse分享s.labels.fieldOptions.optional")}
                                  </div>
                                </SelectItem>
                                <SelectItem value="REQUIRED">
                                  <div class名称="flex items-center gap-2">
                                    <div class名称="w-2 h-2 rounded-full bg-red-500" />
                                    {t("reverse分享s.labels.fieldOptions.required")}
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="emailFieldRequired"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel class名称="flex items-center gap-2 font-medium">
                              <IconUser size={ICON_SIZES.small} />
                              {t("reverse分享s.form.emailFieldRequired.label")}
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger class名称="bg-white dark:bg-gray-900">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="HIDDEN">
                                  <div class名称="flex items-center gap-2">
                                    <div class名称="w-2 h-2 rounded-full bg-gray-400" />
                                    {t("reverse分享s.labels.fieldOptions.hidden")}
                                  </div>
                                </SelectItem>
                                <SelectItem value="OPTIONAL">
                                  <div class名称="flex items-center gap-2">
                                    <div class名称="w-2 h-2 rounded-full bg-blue-500" />
                                    {t("reverse分享s.labels.fieldOptions.optional")}
                                  </div>
                                </SelectItem>
                                <SelectItem value="REQUIRED">
                                  <div class名称="flex items-center gap-2">
                                    <div class名称="w-2 h-2 rounded-full bg-red-500" />
                                    {t("reverse分享s.labels.fieldOptions.required")}
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div class名称="text-xs text-muted-foreground bg-blue-50 dark:bg-blue-950/20 p-3 rounded-md border border-blue-200 dark:border-blue-800">
                      <div class名称="flex items-start gap-2">
                        <Icon设置 size={12} class名称="mt-0.5 text-blue-600 dark:text-blue-400" />
                        <div class名称="space-y-1">
                          <p class名称="font-medium text-blue-900 dark:text-blue-100">Field Configuration:</p>
                          <ul class名称="space-y-0.5 text-blue-800 dark:text-blue-200">
                            <li>
                              • <strong>Hidden:</strong> Field won't appear in the upload form
                            </li>
                            <li>
                              • <strong>Optional:</strong> Field appears but isn't required
                            </li>
                            <li>
                              • <strong>Required:</strong> Field appears and must be filled
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter class名称="gap-2">
                <Button type="button" variant="outline" onClick={handle关闭} disabled={isCreating}>
                  {t("common.cancel")}
                </Button>
                <Button type="submit" disabled={isCreating}>
                  {isCreating ? (
                    <div class名称="flex items-center gap-2">
                      <div class名称="animate-spin">⠋</div>
                      {t("common.creating")}
                    </div>
                  ) : (
                    t("reverse分享s.form.submit")
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
