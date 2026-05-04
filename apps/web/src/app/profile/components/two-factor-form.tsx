"use client";

import { useState } from "react";
import {
  IconAlertTriangle,
  IconCalendar,
  IconClock,
  Icon复制,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconDevices,
  Icon下载,
  IconEye,
  IconEye关闭d,
  IconKey,
  IconShield,
  IconShieldCheck,
  IconTrash,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, Card描述, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  Dialog描述,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useTrustedDevices } from "../hooks/use-trusted-devices";
import { useTwoFactor } from "../hooks/use-two-factor";

export function TwoFactorForm() {
  const t = useTranslations();
  const {
    isLoading,
    status,
    setupData,
    backupCodes,
    verificationCode,
    disable密码,
    isSetupModalOpen,
    isDisableModalOpen,
    is返回upCodesModalOpen,
    setVerificationCode,
    setDisable密码,
    setIsSetupModalOpen,
    setIsDisableModalOpen,
    setIs返回upCodesModalOpen,
    startSetup,
    verifySetup,
    disable2FA,
    generateNew返回upCodes,
    download返回upCodes,
    copy返回upCodes,
  } = useTwoFactor();

  const {
    isLoading: devicesLoading,
    devices,
    is移除ModalOpen,
    is移除AllModalOpen,
    deviceTo移除,
    isRemoving,
    setIs移除ModalOpen,
    setIs移除AllModalOpen,
    handle移除Device,
    confirm移除Device,
    handle移除AllDevices,
    confirm移除AllDevices,
    formatDevice名称,
    formatDate,
  } = useTrustedDevices();

  const [show密码, setShow密码] = useState(false);

  const getDeviceIcon = (userAgent: string) => {
    if (!userAgent) return IconDevices;

    if (userAgent.includes("iPhone") || userAgent.includes("Android") || userAgent.includes("Mobile")) {
      return IconDeviceMobile;
    }

    return IconDeviceDesktop;
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle class名称="flex items-center gap-2">
            <IconShield class名称="h-5 w-5" />
            {t("twoFactor.title")}
          </CardTitle>
          <Card描述>{t("common.loadingSimple")}</Card描述>
        </CardHeader>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle class名称="flex items-center gap-2">
            {status.enabled ? (
              <IconShieldCheck class名称="h-5 w-5 text-green-600" />
            ) : (
              <IconShield class名称="h-5 w-5" />
            )}
            {t("twoFactor.title")}
          </CardTitle>
          <Card描述>{status.enabled ? t("twoFactor.enabled") : t("twoFactor.description")}</Card描述>
        </CardHeader>
        <CardContent class名称="space-y-4">
          <div class名称="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
            <div>
              <p class名称="font-medium">
                {t("twoFactor.status.label")}{" "}
                {status.enabled ? t("twoFactor.status.enabled") : t("twoFactor.status.disabled")}
              </p>
              {status.enabled && (
                <p class名称="text-sm text-muted-foreground">
                  {t("twoFactor.backupCodes.available", { count: status.available返回upCodes })}
                </p>
              )}
            </div>
            <div class名称="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              {status.enabled ? (
                <>
                  <Button
                    variant="outline"
                    onClick={generateNew返回upCodes}
                    disabled={isLoading}
                    class名称="w-full sm:w-auto"
                  >
                    <IconKey class名称="h-4 w-4" />
                    {t("twoFactor.backupCodes.generateNew")}
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => setIsDisableModalOpen(true)}
                    disabled={isLoading}
                    class名称="w-full sm:w-auto"
                  >
                    {t("twoFactor.buttons.disable2FA")}
                  </Button>
                </>
              ) : (
                <Button onClick={startSetup} disabled={isLoading} class名称="w-full sm:w-auto">
                  <IconShield class名称="h-4 w-4" />
                  {t("twoFactor.buttons.enable2FA")}
                </Button>
              )}
            </div>
          </div>

          {/* Trusted Devices Section - Only shown when 2FA is enabled */}
          {status.enabled && (
            <>
              <Separator class名称="my-6" />

              <div class名称="space-y-4">
                <div class名称="flex items-center justify-between">
                  <div class名称="flex items-center gap-2">
                    <IconDevices class名称="h-5 w-5 text-muted-foreground" />
                    <h3 class名称="text-lg font-semibold">{t("twoFactor.trustedDevices.title")}</h3>
                  </div>
                  {devices.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handle移除AllDevices}
                      disabled={isRemoving}
                      class名称="text-muted-foreground hover:text-destructive"
                    >
                      <IconTrash class名称="h-4 w-4" />
                      {t("twoFactor.trustedDevices.removeAll")}
                    </Button>
                  )}
                </div>
                <p class名称="text-sm text-muted-foreground">{t("twoFactor.trustedDevices.description")}</p>

                {devicesLoading ? (
                  <div class名称="text-center py-8">
                    <p class名称="text-muted-foreground">{t("twoFactor.trustedDevices.loading")}</p>
                  </div>
                ) : devices.length === 0 ? (
                  <div class名称="text-center py-12">
                    <IconDevices class名称="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p class名称="text-muted-foreground text-sm">{t("twoFactor.trustedDevices.noDevices")}</p>
                    <p class名称="text-xs text-muted-foreground/70 mt-2">
                      {t("twoFactor.trustedDevices.noDevices描述")}
                    </p>
                  </div>
                ) : (
                  <div class名称="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow class名称="bg-muted/50">
                          <TableHead class名称="w-12"></TableHead>
                          <TableHead class名称="font-semibold">
                            {t("twoFactor.trustedDevices.tableHeaders.device")}
                          </TableHead>
                          <TableHead class名称="font-semibold">
                            {t("twoFactor.trustedDevices.tableHeaders.added")}
                          </TableHead>
                          <TableHead class名称="font-semibold">
                            {t("twoFactor.trustedDevices.tableHeaders.expires")}
                          </TableHead>
                          <TableHead class名称="font-semibold">
                            {t("twoFactor.trustedDevices.tableHeaders.lastUsed")}
                          </TableHead>
                          <TableHead class名称="font-semibold">
                            {t("twoFactor.trustedDevices.tableHeaders.ip添加ress")}
                          </TableHead>
                          <TableHead class名称="w-20 text-center font-semibold">
                            {t("twoFactor.trustedDevices.tableHeaders.actions")}
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {devices.map((device) => {
                          const isExpired = new Date(device.expiresAt) < new Date();
                          const DeviceIcon = getDeviceIcon(device.userAgent || "");

                          return (
                            <TableRow key={device.id}>
                              <TableCell class名称="text-center">
                                <DeviceIcon class名称="h-4 w-4 text-muted-foreground" />
                              </TableCell>
                              <TableCell>
                                <div class名称="flex items-center gap-2">
                                  <span class名称={`font-medium ${isExpired ? "text-muted-foreground" : ""}`}>
                                    {formatDevice名称(device)}
                                  </span>
                                  {isExpired && (
                                    <Badge variant="secondary" class名称="text-xs text-destructive">
                                      {t("twoFactor.trustedDevices.status.expired")}
                                    </Badge>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div class名称="flex items-center gap-1 text-sm text-muted-foreground">
                                  <IconCalendar class名称="h-3 w-3" />
                                  <span>{formatDate(device.createdAt)}</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div
                                  class名称={`flex items-center gap-1 text-sm ${isExpired ? "text-destructive" : "text-muted-foreground"}`}
                                >
                                  <IconClock class名称="h-3 w-3" />
                                  <span>{formatDate(device.expiresAt)}</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                {device.lastUsedAt ? (
                                  <div class名称="flex items-center gap-1 text-sm text-muted-foreground">
                                    <IconClock class名称="h-3 w-3" />
                                    <span>{formatDate(device.lastUsedAt)}</span>
                                  </div>
                                ) : (
                                  <span class名称="text-sm text-muted-foreground">
                                    {t("twoFactor.trustedDevices.status.never")}
                                  </span>
                                )}
                              </TableCell>
                              <TableCell>
                                <span class名称="text-sm text-muted-foreground font-mono">{device.ip添加ress}</span>
                              </TableCell>
                              <TableCell class名称="text-center">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handle移除Device(device)}
                                  disabled={isRemoving}
                                  class名称="text-muted-foreground hover:text-destructive h-8 w-8 p-0"
                                >
                                  <IconTrash class名称="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Setup Modal */}
      <Dialog open={isSetupModalOpen} onOpenChange={setIsSetupModalOpen}>
        <DialogContent class名称="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("twoFactor.setup.title")}</DialogTitle>
            <Dialog描述>{t("twoFactor.setup.description")}</Dialog描述>
          </DialogHeader>

          {setupData && (
            <div class名称="space-y-4">
              {/* QR Code */}
              <div class名称="flex justify-center">
                <img src={setupData.qrCode} alt="2FA QR Code" class名称="w-48 h-48 border rounded-lg" />
              </div>

              {/* Manual Entry */}
              <div>
                <Label class名称="text-sm font-medium">{t("twoFactor.setup.manualEntryKey")}</Label>
                <div class名称="flex items-center gap-2 mt-1">
                  <Input value={setupData.manualEntryKey} readOnly class名称="font-mono text-xs" />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigator.clipboard.writeText(setupData.manualEntryKey)}
                  >
                    <Icon复制 class名称="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Verification Code */}
              <div>
                <Label htmlFor="verification-code" class名称="mb-2">
                  {t("twoFactor.setup.verificationCode")}
                </Label>
                <div class名称="flex justify-start">
                  <InputOTP maxLength={6} value={verificationCode} onChange={setVerificationCode}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <span class名称="text-sm text-muted-foreground mt-1">
                  {t("twoFactor.setup.verificationCode描述")}
                </span>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSetupModalOpen(false)} disabled={isLoading}>
              {t("twoFactor.setup.cancel")}
            </Button>
            <Button onClick={verifySetup} disabled={isLoading || !verificationCode || verificationCode.length !== 6}>
              {t("twoFactor.setup.verifyAndEnable")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Disable Modal */}
      <Dialog open={isDisableModalOpen} onOpenChange={setIsDisableModalOpen}>
        <DialogContent class名称="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("twoFactor.disable.title")}</DialogTitle>
            <Dialog描述>{t("twoFactor.disable.description")}</Dialog描述>
          </DialogHeader>

          <div class名称="space-y-4">
            <div>
              <Label htmlFor="disable-password" class名称="mb-2">
                {t("twoFactor.disable.password")}
              </Label>
              <div class名称="relative">
                <Input
                  id="disable-password"
                  type={show密码 ? "text" : "password"}
                  placeholder={t("twoFactor.disable.passwordPlaceholder")}
                  value={disable密码}
                  onChange={(e) => setDisable密码(e.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  class名称="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShow密码(!show密码)}
                >
                  {show密码 ? (
                    <IconEye class名称="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <IconEye关闭d class名称="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDisableModalOpen(false)} disabled={isLoading}>
              {t("twoFactor.disable.cancel")}
            </Button>
            <Button variant="destructive" onClick={disable2FA} disabled={isLoading || !disable密码}>
              {t("twoFactor.disable.confirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 返回up Codes Modal */}
      <Dialog open={is返回upCodesModalOpen} onOpenChange={setIs返回upCodesModalOpen}>
        <DialogContent class名称="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("twoFactor.backupCodes.title")}</DialogTitle>
            <Dialog描述>{t("twoFactor.backupCodes.description")}</Dialog描述>
          </DialogHeader>

          <div class名称="space-y-4">
            <div class名称="bg-muted p-4 rounded-lg">
              <div class名称="grid grid-cols-2 gap-2 font-mono text-sm">
                {backupCodes.map((code, index) => (
                  <div key={index} class名称="text-center py-1">
                    {code}
                  </div>
                ))}
              </div>
            </div>

            <div class名称="flex gap-2">
              <Button variant="outline" onClick={download返回upCodes} class名称="flex-1">
                <Icon下载 class名称="h-4 w-4" />
                {t("twoFactor.backupCodes.download")}
              </Button>
              <Button variant="outline" onClick={copy返回upCodes} class名称="flex-1">
                <Icon复制 class名称="h-4 w-4" />
                {t("twoFactor.backupCodes.copyToClipboard")}
              </Button>
            </div>

            <div class名称="text-sm text-muted-foreground">
              {t.raw("twoFactor.backupCodes.instructions").map((instruction: string, index: number) => (
                <p key={index}>{instruction}</p>
              ))}
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => setIs返回upCodesModalOpen(false)}>{t("twoFactor.backupCodes.savedMessage")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 移除 Device Modal */}
      <Dialog open={is移除ModalOpen} onOpenChange={setIs移除ModalOpen}>
        <DialogContent class名称="max-w-md">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <IconAlertTriangle class名称="h-5 w-5 text-destructive" />
              {t("twoFactor.trustedDevices.modals.removeDevice.title")}
            </DialogTitle>
            <Dialog描述>{t("twoFactor.trustedDevices.confirm移除")}</Dialog描述>
          </DialogHeader>

          {deviceTo移除 && (
            <div class名称="p-4 bg-muted rounded-lg">
              <p class名称="font-medium">{formatDevice名称(deviceTo移除)}</p>
              <p class名称="text-sm text-muted-foreground">
                {t("twoFactor.trustedDevices.modals.removeDevice.added")} {formatDate(deviceTo移除.createdAt)}
              </p>
              <p class名称="text-xs text-muted-foreground">
                {t("twoFactor.trustedDevices.modals.removeDevice.ip")} {deviceTo移除.ip添加ress}
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIs移除ModalOpen(false)} disabled={isRemoving}>
              {t("twoFactor.trustedDevices.modals.buttons.cancel")}
            </Button>
            <Button variant="destructive" onClick={confirm移除Device} disabled={isRemoving}>
              {isRemoving
                ? t("twoFactor.trustedDevices.modals.buttons.removing")
                : t("twoFactor.trustedDevices.modals.buttons.removeDevice")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 移除 All Devices Modal */}
      <Dialog open={is移除AllModalOpen} onOpenChange={setIs移除AllModalOpen}>
        <DialogContent class名称="max-w-md">
          <DialogHeader>
            <DialogTitle class名称="flex items-center gap-2">
              <IconAlertTriangle class名称="h-5 w-5 text-destructive" />
              {t("twoFactor.trustedDevices.modals.removeAllDevices.title")}
            </DialogTitle>
            <Dialog描述>{t("twoFactor.trustedDevices.confirm移除All")}</Dialog描述>
          </DialogHeader>

          <div class名称="p-4 bg-muted rounded-lg">
            <p class名称="text-sm">
              {t("twoFactor.trustedDevices.modals.removeAllDevices.description", { count: devices.length })}
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIs移除AllModalOpen(false)} disabled={isRemoving}>
              {t("twoFactor.trustedDevices.modals.buttons.cancel")}
            </Button>
            <Button variant="destructive" onClick={confirm移除AllDevices} disabled={isRemoving}>
              {isRemoving
                ? t("twoFactor.trustedDevices.modals.buttons.removing")
                : t("twoFactor.trustedDevices.modals.buttons.removeAllDevices")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
