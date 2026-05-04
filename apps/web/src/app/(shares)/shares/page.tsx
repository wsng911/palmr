"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { DefaultFooter } from "@/components/ui/default-footer";
import { useDisclosure } from "@/hooks/use-disclosure";
import { useEnhancedFileManager } from "@/hooks/use-enhanced-file-manager";
import { use分享Manager } from "@/hooks/use-share-manager";
import { 分享sHeader } from "./components/shares-header";
import { 分享sModals } from "./components/shares-modals";
import { 分享s搜索 } from "./components/shares-search";
import { 分享sTableContainer } from "./components/shares-table-container";
import { use分享s } from "./hooks/use-shares";

export default function 分享sPage() {
  const {
    shares,
    isLoading,
    searchQuery,
    set搜索Query,
    filtered分享s,
    shareToGenerateLink,
    handle复制Link,
    load分享s,
    set分享ToGenerateLink,
    smtpEnabled,
  } = use分享s();

  const { isOpen: is创建ModalOpen, onOpen: onOpen创建Modal, on关闭: on关闭创建Modal } = useDisclosure();
  const shareManager = use分享Manager(load分享s);
  const fileManager = useEnhancedFileManager(load分享s);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <ProtectedRoute>
      <div class名称="w-full h-screen flex flex-col">
        <Navbar />
        <div class名称="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
          <div class名称="flex flex-col gap-8">
            <分享sHeader />
            <Card>
              <CardContent>
                <div class名称="flex flex-col gap-6">
                  <分享s搜索
                    filteredCount={filtered分享s.length}
                    searchQuery={searchQuery}
                    total分享s={shares.length}
                    on创建分享={onOpen创建Modal}
                    on搜索Change={set搜索Query}
                  />

                  <分享sTableContainer
                    shareManager={shareManager}
                    shares={filtered分享s}
                    on复制Link={handle复制Link}
                    on创建分享={onOpen创建Modal}
                  />
                </div>
              </CardContent>
            </Card>

            <分享sModals
              is创建ModalOpen={is创建ModalOpen}
              shareManager={shareManager}
              fileManager={fileManager}
              shareToGenerateLink={shareToGenerateLink}
              shareToViewDetails={shareManager.shareToViewDetails}
              smtpEnabled={smtpEnabled}
              on关闭创建Modal={on关闭创建Modal}
              on关闭GenerateLink={() => set分享ToGenerateLink(null)}
              on关闭ViewDetails={() => shareManager.set分享ToViewDetails(null)}
              onSuccess={load分享s}
            />
          </div>
        </div>
        <DefaultFooter />
      </div>
    </ProtectedRoute>
  );
}
