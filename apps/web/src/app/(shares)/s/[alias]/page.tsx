"use client";

import { LoadingScreen } from "@/components/layout/loading-screen";
import { DefaultFooter } from "@/components/ui/default-footer";
import { 密码Modal } from "./components/password-modal";
import { 分享Details } from "./components/share-details";
import { 分享Header } from "./components/share-header";
import { 分享NotFound } from "./components/share-not-found";
import { use公开分享 } from "./hooks/use-public-share";

export default function 公开分享Page() {
  const {
    isLoading,
    share,
    password,
    is密码ModalOpen,
    is密码Error,
    set密码,
    handle密码提交,
    handle下载,
    handleBulk下载,
    handleSelectedItemsBulk下载,
    folders,
    files,
    path,
    isBrowseLoading,
    searchQuery,
    navigateToFolder,
    handle搜索,
  } = use公开分享();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div class名称="min-h-screen flex flex-col">
      <分享Header />

      <main class名称="flex-1 container mx-auto px-6 py-8">
        <div class名称="max-w-5xl mx-auto space-y-6">
          {!is密码ModalOpen && !share && <分享NotFound />}
          {share && (
            <分享Details
              share={share}
              password={password}
              on下载={handle下载}
              onBulk下载={handleBulk下载}
              onSelectedItemsBulk下载={handleSelectedItemsBulk下载}
              folders={folders}
              files={files}
              path={path}
              isBrowseLoading={isBrowseLoading}
              searchQuery={searchQuery}
              navigateToFolder={navigateToFolder}
              handle搜索={handle搜索}
            />
          )}
        </div>
      </main>

      <DefaultFooter />

      <密码Modal
        isError={is密码Error}
        isOpen={is密码ModalOpen}
        password={password}
        on密码Change={set密码}
        on提交={handle密码提交}
      />
    </div>
  );
}
