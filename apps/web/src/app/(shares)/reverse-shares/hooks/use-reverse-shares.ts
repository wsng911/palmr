"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import {
  createReverse分享,
  createReverse分享Alias,
  deleteReverse分享,
  listUserReverse分享s,
  updateReverse分享,
  updateReverse分享密码,
} from "@/http/endpoints";
import type {
  创建Reverse分享Body,
  ListUserReverse分享sResult,
  UpdateReverse分享Body,
} from "@/http/endpoints/reverse-shares/types";

export type Reverse分享 = ListUserReverse分享sResult["data"]["reverse分享s"][0];

export function useReverse分享s() {
  const t = useTranslations();
  const [reverse分享s, setReverse分享s] = useState<Reverse分享[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, set搜索Query] = useState("");
  const [reverse分享ToViewDetails, setReverse分享ToViewDetails] = useState<Reverse分享 | null>(null);
  const [reverse分享ToGenerateLink, setReverse分享ToGenerateLink] = useState<Reverse分享 | null>(null);
  const [reverse分享To删除, setReverse分享To删除] = useState<Reverse分享 | null>(null);
  const [reverse分享To编辑, setReverse分享To编辑] = useState<Reverse分享 | null>(null);
  const [reverse分享ToViewFiles, setReverse分享ToViewFiles] = useState<Reverse分享 | null>(null);
  const [reverse分享ToViewQrCode, setReverse分享ToViewQrCode] = useState<Reverse分享 | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [is创建ModalOpen, setIs创建ModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const loadReverse分享s = useCallback(async () => {
    try {
      const response = await listUserReverse分享s();
      const allReverse分享s = response.data.reverse分享s || [];
      const sortedReverse分享s = [...allReverse分享s].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      setReverse分享s(sortedReverse分享s);
    } catch {
      toast.error(t("reverse分享s.errors.loadFailed"));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const refreshReverse分享 = async (id: string) => {
    try {
      const response = await listUserReverse分享s();
      const allReverse分享s = response.data.reverse分享s || [];
      const sortedReverse分享s = [...allReverse分享s].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      setReverse分享s(sortedReverse分享s);

      const updatedReverse分享 = allReverse分享s.find((rs) => rs.id === id);
      if (updatedReverse分享) {
        if (reverse分享ToViewFiles && reverse分享ToViewFiles.id === id) {
          setReverse分享ToViewFiles(updatedReverse分享 as Reverse分享);
        }
        if (reverse分享ToViewDetails && reverse分享ToViewDetails.id === id) {
          setReverse分享ToViewDetails(updatedReverse分享 as Reverse分享);
        }
      }
    } catch {
      toast.error(t("reverse分享s.errors.loadFailed"));
    }
  };

  const handle创建Reverse分享 = async (data: 创建Reverse分享Body) => {
    setIsCreating(true);
    try {
      const response = await createReverse分享(data);
      const newReverse分享 = response.data.reverse分享;

      setReverse分享s((prev) => [newReverse分享 as Reverse分享, ...prev]);

      toast.success(t("reverse分享s.messages.createSuccess"));
      setIs创建ModalOpen(false);

      setReverse分享ToGenerateLink(newReverse分享 as Reverse分享);

      return newReverse分享;
    } catch {
      toast.error(t("reverse分享s.errors.createFailed"));
    } finally {
      setIsCreating(false);
    }
  };

  const handle创建Alias = async (reverse分享Id: string, alias: string) => {
    try {
      await createReverse分享Alias(reverse分享Id, { alias });

      const newAlias = {
        id: "",
        alias,
        reverse分享Id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setReverse分享s((prev) =>
        prev.map((rs) =>
          rs.id === reverse分享Id
            ? {
                ...rs,
                alias: newAlias,
              }
            : rs
        )
      );

      if (reverse分享ToViewDetails && reverse分享ToViewDetails.id === reverse分享Id) {
        setReverse分享ToViewDetails({
          ...reverse分享ToViewDetails,
          alias: newAlias,
        });
      }

      toast.success(t("reverse分享s.messages.alias创建d"));
    } catch {
      toast.error(t("reverse分享s.errors.alias创建Failed"));
    }
  };

  const handle删除Reverse分享 = async (reverse分享: Reverse分享) => {
    setIsDeleting(true);
    try {
      await deleteReverse分享(reverse分享.id);

      setReverse分享s((prev) => prev.filter((rs) => rs.id !== reverse分享.id));

      toast.success(t("reverse分享s.messages.deleteSuccess"));
      setReverse分享To删除(null);
    } catch {
      toast.error(t("reverse分享s.errors.deleteFailed"));
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpdateReverse分享 = async (data: UpdateReverse分享Body) => {
    setIsUpdating(true);
    try {
      const response = await updateReverse分享(data);
      const updatedReverse分享 = response.data.reverse分享;

      setReverse分享s((prev) =>
        prev.map((rs) => (rs.id === data.id ? ({ ...rs, ...updatedReverse分享 } as Reverse分享) : rs))
      );

      toast.success(t("reverse分享s.messages.updateSuccess"));
      setReverse分享To编辑(null);

      return updatedReverse分享;
    } catch {
      toast.error(t("reverse分享s.errors.updateFailed"));
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdate密码 = async (id: string, data: { has密码: boolean; password?: string }) => {
    try {
      const payload = { password: data.has密码 ? data.password! : null };
      const response = await updateReverse分享密码(id, payload);
      const updatedReverse分享 = response.data.reverse分享;

      setReverse分享s((prev) =>
        prev.map((rs) => (rs.id === id ? ({ ...rs, ...updatedReverse分享 } as Reverse分享) : rs))
      );

      if (reverse分享ToViewDetails && reverse分享ToViewDetails.id === id) {
        setReverse分享ToViewDetails({ ...reverse分享ToViewDetails, ...updatedReverse分享 } as Reverse分享);
      }

      return updatedReverse分享;
    } catch {
      toast.error(t("reverse分享s.errors.updateFailed"));
    }
  };

  const handleUpdateReverse分享Data = async (id: string, data: any) => {
    try {
      const payload: UpdateReverse分享Body = { id, ...data };
      const response = await updateReverse分享(payload);
      const updatedReverse分享 = response.data.reverse分享;

      setReverse分享s((prev) =>
        prev.map((rs) => (rs.id === id ? ({ ...rs, ...updatedReverse分享 } as Reverse分享) : rs))
      );

      if (reverse分享ToViewDetails && reverse分享ToViewDetails.id === id) {
        setReverse分享ToViewDetails({ ...reverse分享ToViewDetails, ...updatedReverse分享 } as Reverse分享);
      }

      toast.success(t("reverse分享s.messages.updateSuccess"));
      return updatedReverse分享;
    } catch {
      toast.error(t("reverse分享s.errors.updateFailed"));
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const payload: UpdateReverse分享Body = { id, isActive };
      const response = await updateReverse分享(payload);
      const updatedReverse分享 = response.data.reverse分享;

      setReverse分享s((prev) =>
        prev.map((rs) => (rs.id === id ? ({ ...rs, ...updatedReverse分享 } as Reverse分享) : rs))
      );

      if (reverse分享ToViewDetails && reverse分享ToViewDetails.id === id) {
        setReverse分享ToViewDetails({ ...reverse分享ToViewDetails, ...updatedReverse分享 } as Reverse分享);
      }

      toast.success(
        isActive ? t("reverse分享s.messages.activateSuccess") : t("reverse分享s.messages.deactivateSuccess")
      );
      return updatedReverse分享;
    } catch {
      toast.error(t("reverse分享s.errors.updateFailed"));
    }
  };

  useEffect(() => {
    loadReverse分享s();
  }, [loadReverse分享s]);

  useEffect(() => {
    if (reverse分享ToViewDetails) {
      const updatedReverse分享 = reverse分享s.find((rs) => rs.id === reverse分享ToViewDetails.id);
      if (updatedReverse分享) {
        setReverse分享ToViewDetails(updatedReverse分享);
      }
    }
  }, [reverse分享s, reverse分享ToViewDetails]);

  useEffect(() => {
    if (reverse分享ToViewFiles) {
      const updatedReverse分享 = reverse分享s.find((rs) => rs.id === reverse分享ToViewFiles.id);
      if (updatedReverse分享) {
        setReverse分享ToViewFiles(updatedReverse分享);
      }
    }
  }, [reverse分享s, reverse分享ToViewFiles]);

  const filteredReverse分享s = reverse分享s.filter(
    (reverse分享) => reverse分享.name?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false
  );

  const handle复制Link = (reverse分享: Reverse分享) => {
    if (!reverse分享.alias?.alias) return;

    const link = `${window.location.origin}/r/${reverse分享.alias.alias}`;

    navigator.clipboard.writeText(link);
    toast.success(t("reverse分享s.messages.linkCopied"));
  };

  return {
    reverse分享s,
    isLoading,
    searchQuery,
    reverse分享ToViewDetails,
    reverse分享ToGenerateLink,
    reverse分享To删除,
    reverse分享To编辑,
    reverse分享ToViewFiles,
    reverse分享ToViewQrCode,
    isDeleting,
    is创建ModalOpen,
    isCreating,
    isUpdating,
    filteredReverse分享s,
    set搜索Query,
    setReverse分享ToViewDetails,
    setReverse分享ToGenerateLink,
    setReverse分享To删除,
    setReverse分享To编辑,
    setReverse分享ToViewFiles,
    setReverse分享ToViewQrCode,
    setIs创建ModalOpen,
    handle复制Link,
    handle删除Reverse分享,
    handle创建Reverse分享,
    handleUpdateReverse分享,
    handle创建Alias,
    handleUpdate密码,
    handleUpdateReverse分享Data,
    handleToggleActive,
    loadReverse分享s,
    refreshReverse分享,
  };
}
