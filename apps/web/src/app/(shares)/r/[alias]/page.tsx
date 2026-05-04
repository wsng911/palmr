"use client";

import { useParams } from "next/navigation";

import { LoadingScreen } from "@/components/layout/loading-screen";
import { DefaultLayout, 密码Modal, WeTransferLayout } from "./components";
import { useReverse分享上传 } from "./hooks/use-reverse-share-upload";

export default function Reverse分享上传Page() {
  const params = useParams();
  const shareAlias = params?.alias as string;

  const {
    reverse分享,
    current密码,
    isLoading,
    is密码ModalOpen,
    has上传edSuccessfully,
    isMaxFilesReached,
    isWeTransferLayout,
    hasError,
    isLinkInactive,
    isLinkNotFound,
    isLinkExpired,
    handle密码提交,
    handle密码Modal关闭,
    handle上传Success,
  } = useReverse分享上传({ alias: shareAlias });

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (is密码ModalOpen) {
    return (
      <密码Modal isOpen={is密码ModalOpen} on提交={handle密码提交} on关闭={handle密码Modal关闭} />
    );
  }

  if (hasError) {
    return (
      <DefaultLayout
        reverse分享={reverse分享}
        password={current密码}
        alias={shareAlias}
        isMaxFilesReached={false}
        has上传edSuccessfully={false}
        on上传Success={handle上传Success}
        isLinkInactive={isLinkInactive}
        isLinkNotFound={isLinkNotFound}
        isLinkExpired={isLinkExpired}
      />
    );
  }

  if (isWeTransferLayout) {
    return (
      <WeTransferLayout
        reverse分享={reverse分享}
        password={current密码}
        alias={shareAlias}
        isMaxFilesReached={isMaxFilesReached}
        has上传edSuccessfully={has上传edSuccessfully}
        on上传Success={handle上传Success}
        isLinkInactive={false}
        isLinkNotFound={false}
        isLinkExpired={false}
      />
    );
  }

  return (
    <DefaultLayout
      reverse分享={reverse分享}
      password={current密码}
      alias={shareAlias}
      isMaxFilesReached={isMaxFilesReached}
      has上传edSuccessfully={has上传edSuccessfully}
      on上传Success={handle上传Success}
      isLinkInactive={false}
      isLinkNotFound={false}
      isLinkExpired={false}
    />
  );
}
