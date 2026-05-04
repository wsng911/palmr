"use client";

import { useCallback, useState } from "react";
import { IconCheck, IconFile, IconMail, Icon上传, IconUser, IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { useUppy上传 } from "@/hooks/useUppy上传";
import {
  abortMultipart上传ByAlias,
  completeMultipart上传ByAlias,
  createMultipart上传ByAlias,
  getMultipartPartUrlByAlias,
  getPresignedUrlFor上传ByAlias,
  registerFile上传ByAlias,
} from "@/http/endpoints";
import { formatFileSize } from "@/utils/format-file-size";
import { UPLOAD_CONFIG } from "../constants";
import { File上传SectionProps } from "../types";

export function File上传Section({ reverse分享, password, alias, on上传Success }: File上传SectionProps) {
  const [uploader名称, set上传er名称] = useState("");
  const [uploader邮箱, set上传er邮箱] = useState("");
  const [description, set描述] = useState("");

  const t = useTranslations();

  const { addFiles, start上传, removeFile, retry上传, file上传s, is上传ing } = useUppy上传({
    onValidate: async (file) => {
      // Client-side validations
      if (reverse分享.maxFileSize && file.size > reverse分享.maxFileSize) {
        const error = t("reverse分享s.upload.errors.fileTooLarge", {
          maxSize: formatFileSize(reverse分享.maxFileSize),
        });
        toast.error(error);
        throw new Error(error);
      }

      if (reverse分享.allowedFileTypes) {
        const extension = file.name.split(".").pop()?.toLowerCase();
        const allowed = reverse分享.allowedFileTypes.split(",").map((t) => t.trim().toLowerCase());
        if (extension && !allowed.includes(extension)) {
          const error = t("reverse分享s.upload.errors.fileTypeNotAllowed", {
            allowedTypes: reverse分享.allowedFileTypes,
          });
          toast.error(error);
          throw new Error(error);
        }
      }

      if (reverse分享.maxFiles) {
        const totalFiles = file上传s.length + 1 + reverse分享.currentFileCount;
        if (totalFiles > reverse分享.maxFiles) {
          const error = t("reverse分享s.upload.errors.maxFilesExceeded", {
            maxFiles: reverse分享.maxFiles,
          });
          toast.error(error);
          throw new Error(error);
        }
      }
    },
    onBefore上传: async (file) => {
      const timestamp = Date.now();
      const sanitizedFile名称 = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
      return `reverse-shares/${alias}/${timestamp}-${sanitizedFile名称}`;
    },
    getPresignedUrl: async (object名称) => {
      const response = await getPresignedUrlFor上传ByAlias(
        alias,
        { object名称 },
        password ? { password } : undefined
      );
      return { url: response.data.url, method: "PUT" };
    },
    onAfter上传: async (fileId, file, object名称) => {
      const fileExtension = file.name.split(".").pop() || "";

      await registerFile上传ByAlias(
        alias,
        {
          name: file.name,
          description: description || undefined,
          extension: fileExtension,
          size: file.size,
          object名称,
          uploader邮箱: uploader邮箱 || undefined,
          uploader名称: uploader名称 || undefined,
        },
        password ? { password } : undefined
      );
    },
    onSuccess: () => {
      const successCount = file上传s.filter((u) => u.status === "success").length;

      if (successCount > 0) {
        toast.success(
          t("reverse分享s.upload.success.countMessage", {
            count: successCount,
          })
        );

        on上传Success?.();
      }
    },
    // Custom multipart functions for reverse share uploads (no auth required)
    customMultipartFunctions: {
      createMultipart上传: async (filename: string, extension: string) => {
        const response = await createMultipart上传ByAlias(
          alias,
          { filename, extension },
          password ? { password } : undefined
        );
        return response.data;
      },
      getMultipartPartUrl: async (uploadId: string, object名称: string, partNumber: string) => {
        const response = await getMultipartPartUrlByAlias(alias, { uploadId, object名称, partNumber, password });
        return response.data;
      },
      completeMultipart上传: async (
        uploadId: string,
        object名称: string,
        parts: Array<{ PartNumber: number; ETag: string }>
      ) => {
        const response = await completeMultipart上传ByAlias(
          alias,
          { uploadId, object名称, parts },
          password ? { password } : undefined
        );
        return response.data;
      },
      abortMultipart上传: async (uploadId: string, object名称: string) => {
        const response = await abortMultipart上传ByAlias(
          alias,
          { uploadId, object名称 },
          password ? { password } : undefined
        );
        return response.data;
      },
    },
  });

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      addFiles(acceptedFiles);
    },
    [addFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    disabled: is上传ing,
  });

  const validate上传Requirements = (): boolean => {
    if (file上传s.length === 0) {
      toast.error(t("reverse分享s.upload.errors.selectAtLeastOneFile"));
      return false;
    }

    const nameRequired = reverse分享.nameFieldRequired === "REQUIRED";
    const emailRequired = reverse分享.emailFieldRequired === "REQUIRED";

    if (nameRequired && !uploader名称.trim()) {
      toast.error(t("reverse分享s.upload.errors.provide名称Required"));
      return false;
    }

    if (emailRequired && !uploader邮箱.trim()) {
      toast.error(t("reverse分享s.upload.errors.provide邮箱Required"));
      return false;
    }

    return true;
  };

  const handle上传 = async () => {
    if (!validate上传Requirements()) return;
    start上传();
  };

  const getCan上传 = (): boolean => {
    if (file上传s.length === 0 || is上传ing) return false;

    const nameRequired = reverse分享.nameFieldRequired === "REQUIRED";
    const emailRequired = reverse分享.emailFieldRequired === "REQUIRED";
    const nameHidden = reverse分享.nameFieldRequired === "HIDDEN";
    const emailHidden = reverse分享.emailFieldRequired === "HIDDEN";

    if (nameHidden && emailHidden) return true;

    if (nameRequired && !uploader名称.trim()) return false;

    if (emailRequired && !uploader邮箱.trim()) return false;

    return true;
  };

  const can上传 = getCan上传();
  const allFilesProcessed = file上传s.every((file) => file.status === "success" || file.status === "error");
  const hasSuccessful上传s = file上传s.some((file) => file.status === "success");

  const getDragActiveStyles = () => {
    if (isDragActive) {
      return "border-green-500 bg-blue-50 dark:bg-green-950/20";
    }
    return "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500";
  };

  const getDropzoneStyles = () => {
    const baseStyles = "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors";
    const dragStyles = getDragActiveStyles();
    const disabledStyles = is上传ing ? "opacity-50 cursor-not-allowed" : "";

    return `${baseStyles} ${dragStyles} ${disabledStyles}`.trim();
  };

  const renderFileRestrictions = () => {
    const calculateRemainingFiles = (): number => {
      if (!reverse分享.maxFiles) return 0;
      const currentTotal = reverse分享.currentFileCount + file上传s.length;
      const remaining = reverse分享.maxFiles - currentTotal;
      return Math.max(0, remaining);
    };

    const remainingFiles = calculateRemainingFiles();

    return (
      <p class名称="text-sm text-gray-500 dark:text-gray-400">
        {reverse分享.allowedFileTypes && (
          <>
            {t("reverse分享s.upload.fileDropzone.acceptedTypes", { types: reverse分享.allowedFileTypes })}
            <br />
          </>
        )}
        {reverse分享.maxFileSize && (
          <>
            {t("reverse分享s.upload.fileDropzone.maxFileSize", { size: formatFileSize(reverse分享.maxFileSize) })}
            <br />
          </>
        )}
        {reverse分享.maxFiles && (
          <>
            {t("reverse分享s.upload.fileDropzone.remainingFiles", {
              remaining: remainingFiles,
              max: reverse分享.maxFiles,
            })}
          </>
        )}
      </p>
    );
  };

  const renderFile状态Badge = (file状态: string) => {
    if (file状态 === "success") {
      return (
        <Badge variant="default" class名称="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
          <IconCheck class名称="h-3 w-3 mr-1" />
          {t("reverse分享s.upload.fileList.status上传ed")}
        </Badge>
      );
    }

    if (file状态 === "error") {
      return <Badge variant="destructive">{t("reverse分享s.upload.fileList.statusError")}</Badge>;
    }

    return null;
  };

  const renderFileItem = (upload: any) => (
    <div key={upload.id} class名称="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <IconFile class名称="h-5 w-5 text-gray-500 flex-shrink-0" />
      <div class名称="flex-1 min-w-0">
        <p class名称="text-sm font-medium text-gray-900 dark:text-white truncate">{upload.file.name}</p>
        <p class名称="text-xs text-gray-500">{formatFileSize(upload.file.size)}</p>
        {upload.status === "uploading" && <Progress value={upload.progress} class名称="mt-2 h-2" />}
        {upload.status === "error" && upload.error && <p class名称="text-xs text-red-500 mt-1">{upload.error}</p>}
      </div>
      <div class名称="flex items-center gap-2">
        {renderFile状态Badge(upload.status)}
        {upload.status === "pending" && (
          <Button size="sm" variant="ghost" onClick={() => removeFile(upload.id)} disabled={is上传ing}>
            <IconX class名称="h-4 w-4" />
          </Button>
        )}
        {upload.status === "error" && (
          <div class名称="flex gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => retry上传(upload.id)}
              disabled={is上传ing}
              title={t("reverse分享s.upload.errors.retry")}
            >
              <Icon上传 class名称="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => removeFile(upload.id)} disabled={is上传ing}>
              <IconX class名称="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div class名称="space-y-6">
      <div {...getRootProps()} class名称={getDropzoneStyles()}>
        <input {...getInputProps()} />
        <Icon上传 class名称="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 class名称="text-lg font-medium text-gray-900 dark:text-white mb-2">
          {isDragActive
            ? t("reverse分享s.upload.fileDropzone.dragActive")
            : t("reverse分享s.upload.fileDropzone.dragInactive")}
        </h3>
        {renderFileRestrictions()}
      </div>

      {file上传s.length > 0 && (
        <div class名称="space-y-2">
          <h4 class名称="font-medium text-gray-900 dark:text-white">{t("reverse分享s.upload.fileList.title")}</h4>
          {file上传s.map(renderFileItem)}
        </div>
      )}

      <div class名称="space-y-4">
        <div class名称="grid grid-cols-1 gap-4">
          {reverse分享.nameFieldRequired !== "HIDDEN" && (
            <div class名称="space-y-2">
              <Label htmlFor="name">
                <IconUser class名称="inline h-4 w-4" />
                {reverse分享.nameFieldRequired === "OPTIONAL"
                  ? t("reverse分享s.upload.form.nameLabelOptional")
                  : t("reverse分享s.upload.form.nameLabel")}
                {reverse分享.nameFieldRequired === "REQUIRED" && <span class名称="text-red-500 ml-1">*</span>}
              </Label>
              <Input
                id="name"
                placeholder={t("reverse分享s.upload.form.namePlaceholder")}
                value={uploader名称}
                onChange={(e) => set上传er名称(e.target.value)}
                disabled={is上传ing}
                required={reverse分享.nameFieldRequired === "REQUIRED"}
              />
            </div>
          )}
          {reverse分享.emailFieldRequired !== "HIDDEN" && (
            <div class名称="space-y-2">
              <Label htmlFor="email">
                <IconMail class名称="inline h-4 w-4" />
                {reverse分享.emailFieldRequired === "OPTIONAL"
                  ? t("reverse分享s.upload.form.emailLabelOptional")
                  : t("reverse分享s.upload.form.emailLabel")}
                {reverse分享.emailFieldRequired === "REQUIRED" && <span class名称="text-red-500 ml-1">*</span>}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder={t("reverse分享s.upload.form.emailPlaceholder")}
                value={uploader邮箱}
                onChange={(e) => set上传er邮箱(e.target.value)}
                disabled={is上传ing}
                required={reverse分享.emailFieldRequired === "REQUIRED"}
              />
            </div>
          )}
        </div>
        <div class名称="space-y-2">
          <Label htmlFor="description">{t("reverse分享s.upload.form.descriptionLabel")}</Label>
          <Textarea
            id="description"
            placeholder={t("reverse分享s.upload.form.descriptionPlaceholder")}
            value={description}
            onChange={(e) => set描述(e.target.value)}
            disabled={is上传ing}
            rows={UPLOAD_CONFIG.TEXTAREA_ROWS}
          />
        </div>
      </div>

      <Button onClick={handle上传} disabled={!can上传} class名称="w-full text-white" size="lg" variant="default">
        {is上传ing
          ? t("reverse分享s.upload.form.uploading")
          : t("reverse分享s.upload.form.uploadButton", { count: file上传s.length })}
      </Button>

      {allFilesProcessed && hasSuccessful上传s && (
        <div class名称="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
          <p class名称="text-green-800 dark:text-green-200 font-medium">{t("reverse分享s.upload.success.title")}</p>
          <p class名称="text-sm text-green-600 dark:text-green-300 mt-1">
            {t("reverse分享s.upload.success.description")}
          </p>
        </div>
      )}
    </div>
  );
}
