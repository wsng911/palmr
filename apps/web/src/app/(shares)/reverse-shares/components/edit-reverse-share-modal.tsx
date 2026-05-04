"use client";

import { useEffect } from "react";
import {
  IconCalendar,
  IconChevronDown,
  IconChevronUp,
  Icon编辑,
  IconEye,
  IconFile,
  IconFiles,
  IconLock,
  Icon设置,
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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { UpdateReverse分享Body } from "@/http/endpoints/reverse-shares/types";
import { Reverse分享 } from "../hooks/use-reverse-shares";
import { FileSizeInput } from "./file-size-input";
import { FileTypesTagsInput } from "./file-types-tags-input";

const DEFAULT_VALUES = {
  EMPTY_STRING: "",
  ZERO_STRING: "0",
  PAGE_LAYOUT: "DEFAULT" as const,
} as const;

interface 编辑Reverse分享FormData {
  name: string;
  description?: string;
  expiration?: string;
  maxFiles?: string;
  maxFileSize?: string;
  allowedFileTypes?: string;
  pageLayout?: "DEFAULT" | "WETRANSFER";
  nameFieldRequired: "HIDDEN" | "OPTIONAL" | "REQUIRED";
  emailFieldRequired: "HIDDEN" | "OPTIONAL" | "REQUIRED";
  hasExpiration: boolean;
  hasFileLimits: boolean;
  hasFieldRequirements: boolean;
  has密码: boolean;
  password?: string;
  isActive: boolean;
  noFilesLimit: boolean;
  noSizeLimit: boolean;
  allFileTypes: boolean;
}

interface 编辑Reverse分享ModalProps {
  reverse分享: Reverse分享 | null;
  isOpen: boolean;
  on关闭: () => void;
  onUpdateReverse分享: (data: UpdateReverse分享Body) => Promise<any>;
  isUpdating: boolean;
}

function getFormDefaultValues(): 编辑Reverse分享FormData {
  return {
    name: DEFAULT_VALUES.EMPTY_STRING,
    description: DEFAULT_VALUES.EMPTY_STRING,
    expiration: DEFAULT_VALUES.EMPTY_STRING,
    maxFiles: DEFAULT_VALUES.EMPTY_STRING,
    maxFileSize: DEFAULT_VALUES.EMPTY_STRING,
    allowedFileTypes: DEFAULT_VALUES.EMPTY_STRING,
    pageLayout: DEFAULT_VALUES.PAGE_LAYOUT,
    nameFieldRequired: "OPTIONAL",
    emailFieldRequired: "OPTIONAL",
    hasExpiration: false,
    hasFileLimits: false,
    hasFieldRequirements: false,
    has密码: false,
    password: DEFAULT_VALUES.EMPTY_STRING,
    isActive: true,
    noFilesLimit: true,
    noSizeLimit: true,
    allFileTypes: true,
  };
}

function parsePositiveIntegerOrNull(value?: string): number | null {
  if (!value || value === DEFAULT_VALUES.ZERO_STRING) return null;
  const parsed = parseInt(value);
  return parsed > 0 ? parsed : null;
}

function mapReverse分享ToFormData(reverse分享: Reverse分享): 编辑Reverse分享FormData {
  const maxFilesValue = reverse分享.maxFiles?.toString() || DEFAULT_VALUES.ZERO_STRING;
  const maxFileSizeValue = reverse分享.maxFileSize?.toString() || DEFAULT_VALUES.ZERO_STRING;
  const allowedFileTypesValue = reverse分享.allowedFileTypes || DEFAULT_VALUES.EMPTY_STRING;
  const expirationValue = reverse分享.expiration
    ? new Date(reverse分享.expiration).toISOString().slice(0, 16)
    : DEFAULT_VALUES.EMPTY_STRING;

  return {
    name: reverse分享.name || DEFAULT_VALUES.EMPTY_STRING,
    description: reverse分享.description || DEFAULT_VALUES.EMPTY_STRING,
    expiration: expirationValue,
    maxFiles: maxFilesValue,
    maxFileSize: maxFileSizeValue,
    allowedFileTypes: allowedFileTypesValue,
    pageLayout: (reverse分享.pageLayout as "DEFAULT" | "WETRANSFER") || DEFAULT_VALUES.PAGE_LAYOUT,
    nameFieldRequired: (reverse分享.nameFieldRequired as "HIDDEN" | "OPTIONAL" | "REQUIRED") || "OPTIONAL",
    emailFieldRequired: (reverse分享.emailFieldRequired as "HIDDEN" | "OPTIONAL" | "REQUIRED") || "OPTIONAL",
    hasExpiration: !!reverse分享.expiration,
    hasFileLimits: !!(reverse分享.maxFiles || reverse分享.maxFileSize || reverse分享.allowedFileTypes),
    hasFieldRequirements:
      reverse分享.nameFieldRequired !== "OPTIONAL" || reverse分享.emailFieldRequired !== "OPTIONAL",
    has密码: reverse分享.has密码,
    password: DEFAULT_VALUES.EMPTY_STRING,
    isActive: reverse分享.isActive,
    noFilesLimit: !reverse分享.maxFiles,
    noSizeLimit: !reverse分享.maxFileSize,
    allFileTypes: !reverse分享.allowedFileTypes,
  };
}

function buildUpdatePayload(data: 编辑Reverse分享FormData, id: string): UpdateReverse分享Body {
  const payload: UpdateReverse分享Body = {
    id,
    name: data.name,
    pageLayout: data.pageLayout || DEFAULT_VALUES.PAGE_LAYOUT,
    isActive: data.isActive,
    nameFieldRequired: data.nameFieldRequired,
    emailFieldRequired: data.emailFieldRequired,
  };

  if (data.description?.trim()) {
    payload.description = data.description.trim();
  }

  if (data.hasExpiration && data.expiration) {
    payload.expiration = new Date(data.expiration).toISOString();
  } else if (!data.hasExpiration) {
    payload.expiration = undefined;
  }

  if (data.hasFileLimits) {
    payload.maxFiles = parsePositiveIntegerOrNull(data.maxFiles);
    payload.maxFileSize = parsePositiveIntegerOrNull(data.maxFileSize);
  } else {
    payload.maxFiles = null;
    payload.maxFileSize = null;
  }

  payload.allowedFileTypes = data.allowedFileTypes?.trim() || null;

  if (data.has密码 && data.password) {
    payload.password = data.password;
  } else if (!data.has密码) {
    payload.password = undefined;
  }

  return payload;
}

function createToggleButton(isExpanded: boolean, onToggle: () => void, icon: React.ReactNode, label: string) {
  return (
    <div class名称="flex items-center gap-1">
      <Label class名称="flex items-center gap-2">
        {icon}
        {label}
      </Label>
      <Button type="button" variant="ghost" size="icon" class名称="h-6 w-6" onClick={onToggle}>
        {isExpanded ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />}
      </Button>
    </div>
  );
}

function createLimitCheckbox(id: string, checked: boolean, onChange: (checked: boolean) => void, label: string) {
  return (
    <div class名称="flex items-center gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={(checked) => onChange(!!checked)} />
      <label htmlFor={id} class名称="text-sm text-muted-foreground cursor-pointer">
        {label}
      </label>
    </div>
  );
}

function BasicInfoSection({ form, t }: { form: any; t: any }) {
  return (
    <div class名称="space-y-4">
      <FormField
        control={form.control}
        name="name"
        rules={{ required: t("validation.required") }}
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
            <Form描述 class名称="text-xs">{t("reverse分享s.form.description.description")}</Form描述>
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
              <Icon设置 size={16} />
              {t("reverse分享s.form.pageLayout.label")}
            </FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder={t("reverse分享s.form.pageLayout.placeholder")} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="DEFAULT">{t("reverse分享s.form.pageLayout.options.default")}</SelectItem>
                <SelectItem value="WETRANSFER">{t("reverse分享s.form.pageLayout.options.wetransfer")}</SelectItem>
              </SelectContent>
            </Select>
            <Form描述 class名称="text-xs">{t("reverse分享s.form.pageLayout.description")}</Form描述>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="isActive"
        render={({ field }) => (
          <FormItem class名称="flex items-center justify-between rounded-lg border p-3">
            <div class名称="space-y-0.5">
              <FormLabel>{t("reverse分享s.form.status.label")}</FormLabel>
              <Form描述 class名称="text-xs">{t("reverse分享s.form.status.description")}</Form描述>
            </div>
            <FormControl>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
}

function ExpirationSection({ form, t, hasExpiration }: { form: any; t: any; hasExpiration: boolean }) {
  const toggleExpiration = () => {
    const newValue = !hasExpiration;
    form.setValue("hasExpiration", newValue);
    if (!newValue) {
      form.setValue("expiration", DEFAULT_VALUES.EMPTY_STRING);
    }
  };

  return (
    <div class名称="space-y-4">
      {createToggleButton(
        hasExpiration,
        toggleExpiration,
        <IconCalendar size={16} />,
        t("reverse分享s.form.expiration.configure")
      )}

      {hasExpiration && (
        <FormField
          control={form.control}
          name="expiration"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("reverse分享s.form.expiration.label")}</FormLabel>
              <FormControl>
                <Input type="datetime-local" {...field} />
              </FormControl>
              <Form描述 class名称="text-xs">{t("reverse分享s.form.expiration.description")}</Form描述>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    </div>
  );
}

function FileLimitsSection({
  form,
  t,
  hasFileLimits,
  noFilesLimit,
  noSizeLimit,
  allFileTypes,
}: {
  form: any;
  t: any;
  hasFileLimits: boolean;
  noFilesLimit: boolean;
  noSizeLimit: boolean;
  allFileTypes: boolean;
}) {
  const toggleFileLimits = () => {
    const newValue = !hasFileLimits;
    form.setValue("hasFileLimits", newValue);
    if (!newValue) {
      form.setValue("maxFiles", DEFAULT_VALUES.ZERO_STRING);
      form.setValue("maxFileSize", DEFAULT_VALUES.ZERO_STRING);
      form.setValue("allowedFileTypes", DEFAULT_VALUES.EMPTY_STRING);
    }
  };

  return (
    <div class名称="space-y-4">
      {createToggleButton(
        hasFileLimits,
        toggleFileLimits,
        <IconFile size={16} />,
        t("reverse分享s.form.fileLimits.configure")
      )}

      {hasFileLimits && (
        <div class名称="space-y-4">
          <FormField
            control={form.control}
            name="maxFiles"
            render={({ field }) => (
              <FormItem>
                <FormLabel class名称="flex items-center gap-2">
                  <IconEye size={16} />
                  {t("reverse分享s.form.maxFiles.label")}
                </FormLabel>
                <div class名称="space-y-3">
                  {createLimitCheckbox(
                    "no-files-limit-edit",
                    noFilesLimit,
                    (checked) => {
                      form.setValue("noFilesLimit", checked);
                      if (checked) field.onChange(DEFAULT_VALUES.ZERO_STRING);
                    },
                    t("reverse分享s.labels.noFilesLimit")
                  )}
                  {!noFilesLimit && (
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
                <Form描述 class名称="text-xs">{t("reverse分享s.form.maxFiles.description")}</Form描述>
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
                  <IconFiles size={16} />
                  {t("reverse分享s.form.maxFileSize.label")}
                </FormLabel>
                <div class名称="space-y-3">
                  {createLimitCheckbox(
                    "no-size-limit-edit",
                    noSizeLimit,
                    (checked) => {
                      form.setValue("noSizeLimit", checked);
                      if (checked) field.onChange(DEFAULT_VALUES.ZERO_STRING);
                    },
                    t("reverse分享s.labels.noSizeLimit")
                  )}
                  {!noSizeLimit && (
                    <FormControl>
                      <FileSizeInput
                        value={field.value || DEFAULT_VALUES.EMPTY_STRING}
                        onChange={field.onChange}
                        placeholder={t("reverse分享s.form.maxFileSize.placeholder")}
                      />
                    </FormControl>
                  )}
                </div>
                <Form描述 class名称="text-xs">{t("reverse分享s.form.maxFileSize.description")}</Form描述>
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
                  {createLimitCheckbox(
                    "all-file-types-edit",
                    allFileTypes,
                    (checked) => {
                      form.setValue("allFileTypes", checked);
                      if (checked) field.onChange(DEFAULT_VALUES.EMPTY_STRING);
                    },
                    t("reverse分享s.labels.allFileTypes")
                  )}
                  {!allFileTypes && (
                    <FormControl>
                      <FileTypesTagsInput
                        value={field.value ? field.value.split(",").filter(Boolean) : []}
                        onChange={(tags) => field.onChange(tags.join(","))}
                        placeholder="jpg png pdf docx"
                      />
                    </FormControl>
                  )}
                </div>
                <Form描述 class名称="text-xs">{t("reverse分享s.labels.fileTypesHelp")}</Form描述>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      )}
    </div>
  );
}

function 密码Section({ form, t, has密码 }: { form: any; t: any; has密码: boolean }) {
  const toggle密码 = () => {
    const newValue = !has密码;
    form.setValue("has密码", newValue);
    if (!newValue) {
      form.setValue("password", DEFAULT_VALUES.EMPTY_STRING);
    }
  };

  return (
    <div class名称="space-y-4">
      {createToggleButton(
        has密码,
        toggle密码,
        <IconLock size={16} />,
        t("reverse分享s.form.password.configure密码")
      )}

      {has密码 && (
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("reverse分享s.modals.password.password")}</FormLabel>
              <FormControl>
                <Input placeholder={t("reverse分享s.form.password.passwordPlaceholder")} {...field} />
              </FormControl>
              <Form描述 class名称="text-xs">{t("reverse分享s.form.password.passwordHelp")}</Form描述>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
    </div>
  );
}

function FieldRequirementsSection({
  form,
  t,
  hasFieldRequirements,
}: {
  form: any;
  t: any;
  hasFieldRequirements: boolean;
}) {
  const toggleFieldRequirements = () => {
    const newValue = !hasFieldRequirements;
    form.setValue("hasFieldRequirements", newValue);
  };

  return (
    <div class名称="space-y-4">
      {createToggleButton(
        hasFieldRequirements,
        toggleFieldRequirements,
        <IconUser size={16} />,
        t("reverse分享s.form.fieldRequirements.title")
      )}

      {hasFieldRequirements && (
        <div class名称="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 space-y-4">
          <div class名称="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="nameFieldRequired"
              render={({ field }) => (
                <FormItem>
                  <FormLabel class名称="flex items-center gap-2 font-medium">
                    <IconUser size={14} />
                    {t("reverse分享s.form.nameFieldRequired.label")}
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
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
                    <IconUser size={14} />
                    {t("reverse分享s.form.emailFieldRequired.label")}
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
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
  );
}

export function 编辑Reverse分享Modal({
  reverse分享,
  isOpen,
  on关闭,
  onUpdateReverse分享,
  isUpdating,
}: 编辑Reverse分享ModalProps) {
  const t = useTranslations();

  const form = useForm<编辑Reverse分享FormData>({
    defaultValues: getFormDefaultValues(),
  });

  const watchedValues = {
    hasExpiration: form.watch("hasExpiration"),
    hasFileLimits: form.watch("hasFileLimits"),
    hasFieldRequirements: form.watch("hasFieldRequirements"),
    noFilesLimit: form.watch("noFilesLimit"),
    noSizeLimit: form.watch("noSizeLimit"),
    allFileTypes: form.watch("allFileTypes"),
    has密码: form.watch("has密码"),
  };

  useEffect(() => {
    if (reverse分享) {
      form.reset(mapReverse分享ToFormData(reverse分享));
    }
  }, [reverse分享, form]);

  const handle提交 = async (data: 编辑Reverse分享FormData) => {
    if (!reverse分享) return;

    try {
      const payload = buildUpdatePayload(data, reverse分享.id);
      await onUpdateReverse分享(payload);
    } catch {
      // Error is handled by the hook
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={on关闭}>
      <DialogContent class名称="sm:max-w-[500px] md:max-w-[650px] max-h-[85vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle class名称="flex items-center gap-2">
            <Icon编辑 size={20} />
            {t("reverse分享s.modals.edit.title")}
          </DialogTitle>
          <Dialog描述>{t("reverse分享s.modals.edit.description")}</Dialog描述>
        </DialogHeader>

        <div class名称="overflow-y-auto max-h-[calc(85vh-140px)] py-2">
          <Form {...form}>
            <form on提交={form.handle提交(handle提交)} class名称="space-y-6">
              <BasicInfoSection form={form} t={t} />
              <Separator />
              <ExpirationSection form={form} t={t} hasExpiration={watchedValues.hasExpiration} />
              <Separator />
              <FileLimitsSection
                form={form}
                t={t}
                hasFileLimits={watchedValues.hasFileLimits}
                noFilesLimit={watchedValues.noFilesLimit}
                noSizeLimit={watchedValues.noSizeLimit}
                allFileTypes={watchedValues.allFileTypes}
              />
              <Separator />
              <密码Section form={form} t={t} has密码={watchedValues.has密码} />
              <Separator />
              <FieldRequirementsSection form={form} t={t} hasFieldRequirements={watchedValues.hasFieldRequirements} />

              <DialogFooter class名称="gap-2">
                <Button type="button" variant="outline" onClick={on关闭} disabled={isUpdating}>
                  {t("common.cancel")}
                </Button>
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? (
                    <div class名称="flex items-center gap-2">
                      <div class名称="animate-spin">⠋</div>
                      {t("reverse分享s.modals.edit.updating")}
                    </div>
                  ) : (
                    t("reverse分享s.modals.edit.saveChanges")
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
