"use client";

import { IconAlertTriangle, IconRefresh } from "@tabler/icons-react";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, Card描述, CardHeader, CardTitle } from "@/components/ui/card";
import { DefaultFooter } from "@/components/ui/default-footer";
import { 设置Form } from "./components/settings-form";
import { 设置Header } from "./components/settings-header";
import { use设置 } from "./hooks/use-settings";

export default function 设置Page() {
  const settings = use设置();

  if (settings.isLoading) {
    return <LoadingScreen />;
  }

  if (settings.isUnauthorized) {
    return (
      <ProtectedRoute requireAdmin>
        <div class名称="w-full h-screen flex flex-col">
          <Navbar />
          <div class名称="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
            <div class名称="flex flex-col gap-8 items-center justify-center min-h-[50vh]">
              <Card class名称="max-w-md border-destructive/50 bg-destructive/10">
                <CardHeader>
                  <CardTitle class名称="text-destructive flex items-center gap-2">
                    <IconAlertTriangle class名称="h-5 w-5" />
                    Access Denied
                  </CardTitle>
                  <Card描述 class名称="text-destructive/80">
                    {settings.error || "You don't have administrator privileges to access this page."}
                  </Card描述>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                    class名称="w-full flex items-center gap-2"
                  >
                    <IconRefresh class名称="h-4 w-4" />
                    Refresh Page
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
          <DefaultFooter />
        </div>
      </ProtectedRoute>
    );
  }

  if (settings.error && !settings.isUnauthorized) {
    return (
      <ProtectedRoute requireAdmin>
        <div class名称="w-full h-screen flex flex-col">
          <Navbar />
          <div class名称="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
            <div class名称="flex flex-col gap-8 items-center justify-center min-h-[50vh]">
              <Card class名称="max-w-md border-destructive/50 bg-destructive/10">
                <CardHeader>
                  <CardTitle class名称="text-destructive flex items-center gap-2">
                    <IconAlertTriangle class名称="h-5 w-5" />
                    Error Loading 设置
                  </CardTitle>
                  <Card描述 class名称="text-destructive/80">{settings.error}</Card描述>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                    class名称="w-full flex items-center gap-2"
                  >
                    <IconRefresh class名称="h-4 w-4" />
                    Try Again
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
          <DefaultFooter />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requireAdmin>
      <div class名称="w-full h-screen flex flex-col">
        <Navbar />
        <div class名称="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
          <div class名称="flex flex-col gap-8">
            <设置Header />
            <设置Form
              collapsedGroups={settings.collapsedGroups}
              groupForms={settings.groupForms}
              groupedConfigs={settings.groupedConfigs}
              onGroup提交={settings.onGroup提交}
              onToggleCollapse={settings.toggleCollapse}
            />
          </div>
        </div>
        <DefaultFooter />
      </div>
    </ProtectedRoute>
  );
}
