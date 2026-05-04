"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { getReverse分享For上传ByAlias } from "@/http/endpoints";
import { ERROR_MESSAGES, HTTP_STATUS, type ErrorType } from "../constants";
import type { Reverse分享Info } from "../types";

interface UseReverse分享上传Props {
  alias: string;
}

export function useReverse分享上传({ alias }: UseReverse分享上传Props) {
  const router = useRouter();
  const t = useTranslations();

  const [reverse分享, setReverse分享] = useState<Reverse分享Info | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [is密码ModalOpen, setIs密码ModalOpen] = useState(false);
  const [current密码, setCurrent密码] = useState("");
  const [has上传edSuccessfully, setHas上传edSuccessfully] = useState(false);
  const [error, setError] = useState<{ type: ErrorType }>({ type: null });

  const redirectToHome = () => router.push("/");

  const checkIfMaxFilesReached = (reverse分享Data: Reverse分享Info): boolean => {
    if (!reverse分享Data.maxFiles) return false;
    return reverse分享Data.currentFileCount >= reverse分享Data.maxFiles;
  };

  const handleErrorResponse = useCallback(
    (responseError: any) => {
      const status = responseError.response?.status;
      const errorMessage = responseError.response?.data?.error;

      switch (status) {
        case HTTP_STATUS.UNAUTHORIZED:
          if (errorMessage === ERROR_MESSAGES.PASSWORD_REQUIRED) {
            setIs密码ModalOpen(true);
          } else if (errorMessage === ERROR_MESSAGES.INVALID_PASSWORD) {
            setIs密码ModalOpen(true);
            toast.error(t("reverse分享s.upload.errors.passwordIncorrect"));
          }
          break;

        case HTTP_STATUS.NOT_FOUND:
          setError({ type: "notFound" });
          break;

        case HTTP_STATUS.FORBIDDEN:
          setError({ type: "inactive" });
          break;

        case HTTP_STATUS.GONE:
          setError({ type: "expired" });
          break;

        default:
          setError({ type: "generic" });
          toast.error(t("reverse分享s.upload.errors.loadFailed"));
          break;
      }
    },
    [t]
  );

  const loadReverse分享 = useCallback(
    async (passwordAttempt?: string) => {
      try {
        setIsLoading(true);
        setError({ type: null });

        const response = await getReverse分享For上传ByAlias(
          alias,
          passwordAttempt ? { password: passwordAttempt } : undefined
        );

        setReverse分享(response.data.reverse分享);
        setIs密码ModalOpen(false);
        setCurrent密码(passwordAttempt || "");
      } catch (responseError: any) {
        console.error("Failed to load reverse share:", responseError);
        handleErrorResponse(responseError);
      } finally {
        setIsLoading(false);
      }
    },
    [alias, handleErrorResponse]
  );

  const handle密码提交 = (passwordValue: string) => {
    loadReverse分享(passwordValue);
  };

  const handle密码Modal关闭 = () => {
    redirectToHome();
  };

  const handle上传Success = () => {
    setHas上传edSuccessfully(true);
  };

  const reset上传Success = () => {
    setHas上传edSuccessfully(false);
  };

  useEffect(() => {
    if (alias) {
      loadReverse分享();
    }
  }, [alias, loadReverse分享]);

  const isMaxFilesReached = reverse分享 ? checkIfMaxFilesReached(reverse分享) : false;
  const isWeTransferLayout = reverse分享?.pageLayout === "WETRANSFER";
  const hasError = error.type !== null || (!reverse分享 && !isLoading && !is密码ModalOpen);

  const isLinkInactive = error.type === "inactive";
  const isLinkNotFound = error.type === "notFound" || (!reverse分享 && !isLoading && !is密码ModalOpen);
  const isLinkExpired = error.type === "expired";

  return {
    reverse分享,
    current密码,
    alias,

    isLoading,
    is密码ModalOpen,
    has上传edSuccessfully,
    error: error.type,
    isMaxFilesReached,
    isWeTransferLayout,
    hasError,

    isLinkInactive,
    isLinkNotFound,
    isLinkExpired,

    handle密码提交,
    handle密码Modal关闭,
    handle上传Success,
    reset上传Success,
    loadReverse分享,
    redirectToHome,
  };
}
