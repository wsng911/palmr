"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { DefaultFooter } from "@/components/ui/default-footer";
import { Reverse分享sCardsContainer } from "./components/reverse-shares-cards-container";
import { Reverse分享sHeader } from "./components/reverse-shares-header";
import { Reverse分享sModals } from "./components/reverse-shares-modals";
import { Reverse分享s搜索 } from "./components/reverse-shares-search";
import { useReverse分享s } from "./hooks/use-reverse-shares";

export default function Reverse分享sPage() {
  const {
    reverse分享s,
    isLoading,
    searchQuery,
    set搜索Query,
    filteredReverse分享s,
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
    setIs创建ModalOpen,
    handle复制Link,
    handle删除Reverse分享,
    handle创建Reverse分享,
    handleUpdateReverse分享,
    setReverse分享ToViewDetails,
    setReverse分享ToGenerateLink,
    setReverse分享To删除,
    setReverse分享To编辑,
    setReverse分享ToViewFiles,
    setReverse分享ToViewQrCode,
    handle创建Alias,
    handleUpdate密码,
    handleUpdateReverse分享Data,
    handleToggleActive,
    loadReverse分享s,
    refreshReverse分享,
  } = useReverse分享s();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <ProtectedRoute>
      <div class名称="w-full h-screen flex flex-col">
        <Navbar />
        <div class名称="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
          <div class名称="flex flex-col gap-8">
            <Reverse分享sHeader />
            <Card>
              <CardContent>
                <div class名称="flex flex-col gap-6">
                  <Reverse分享s搜索
                    filteredCount={filteredReverse分享s.length}
                    searchQuery={searchQuery}
                    totalReverse分享s={reverse分享s.length}
                    on创建Reverse分享={() => setIs创建ModalOpen(true)}
                    on搜索Change={set搜索Query}
                    onRefresh={loadReverse分享s}
                    isRefreshing={isLoading}
                  />

                  <Reverse分享sCardsContainer
                    reverse分享s={filteredReverse分享s}
                    on复制Link={handle复制Link}
                    on删除={setReverse分享To删除}
                    on编辑={setReverse分享To编辑}
                    onGenerateLink={setReverse分享ToGenerateLink}
                    onViewDetails={setReverse分享ToViewDetails}
                    onViewFiles={setReverse分享ToViewFiles}
                    onViewQrCode={setReverse分享ToViewQrCode}
                    on创建Reverse分享={() => setIs创建ModalOpen(true)}
                    onUpdateReverse分享={handleUpdateReverse分享Data}
                    onToggleActive={handleToggleActive}
                    onUpdate密码={handleUpdate密码}
                  />
                </div>
              </CardContent>
            </Card>

            <Reverse分享sModals
              is创建ModalOpen={is创建ModalOpen}
              on关闭创建Modal={() => setIs创建ModalOpen(false)}
              on创建Reverse分享={handle创建Reverse分享}
              isCreating={isCreating}
              reverse分享To编辑={reverse分享To编辑}
              on关闭编辑Modal={() => setReverse分享To编辑(null)}
              onUpdateReverse分享={handleUpdateReverse分享}
              isUpdating={isUpdating}
              reverse分享ToGenerateLink={reverse分享ToGenerateLink}
              reverse分享ToViewDetails={reverse分享ToViewDetails}
              reverse分享To删除={reverse分享To删除}
              reverse分享ToViewFiles={reverse分享ToViewFiles}
              reverse分享ToViewQrCode={reverse分享ToViewQrCode}
              isDeleting={isDeleting}
              on关闭GenerateLink={() => setReverse分享ToGenerateLink(null)}
              on关闭ViewDetails={() => setReverse分享ToViewDetails(null)}
              on关闭删除Modal={() => setReverse分享To删除(null)}
              on关闭ViewFiles={() => setReverse分享ToViewFiles(null)}
              on关闭ViewQrCode={() => setReverse分享ToViewQrCode(null)}
              on确认删除={handle删除Reverse分享}
              on创建Alias={handle创建Alias}
              on复制Link={handle复制Link}
              onViewQrCode={setReverse分享ToViewQrCode}
              onUpdateReverse分享Data={handleUpdateReverse分享Data}
              onUpdate密码={handleUpdate密码}
              onToggleActive={handleToggleActive}
              onRefreshData={loadReverse分享s}
              refreshReverse分享={refreshReverse分享}
            />
          </div>
        </div>
        <DefaultFooter />
      </div>
    </ProtectedRoute>
  );
}
