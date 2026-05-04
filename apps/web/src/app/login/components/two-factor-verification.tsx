"use client";

import { useState } from "react";
import { IconShield } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent, Card描述, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

interface TwoFactorVerificationProps {
  twoFactorCode: string;
  setTwoFactorCode: (code: string) => void;
  on提交: (rememberDevice?: boolean) => void;
  error?: string;
  is提交ting: boolean;
}

export function TwoFactorVerification({
  twoFactorCode,
  setTwoFactorCode,
  on提交,
  error,
  is提交ting,
}: TwoFactorVerificationProps) {
  const t = useTranslations();
  const [show返回upCode, setShow返回upCode] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);

  const handle提交 = (e: React.FormEvent) => {
    e.preventDefault();
    on提交(rememberDevice);
  };

  const handleCodeChange = (value: string) => {
    setTwoFactorCode(value);
  };

  const handle返回upCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    setTwoFactorCode(value);
  };

  return (
    <Card class名称="w-full max-w-md mx-auto">
      <CardHeader class名称="text-center">
        <div class名称="flex justify-center mb-4">
          <div class名称="p-3 rounded-full bg-primary/10">
            <IconShield class名称="h-8 w-8 text-primary" />
          </div>
        </div>
        <CardTitle>{t("twoFactor.verification.title")}</CardTitle>
        <Card描述>
          {show返回upCode ? t("twoFactor.verification.backup描述") : t("twoFactor.verification.description")}
        </Card描述>
      </CardHeader>
      <CardContent>
        <form on提交={handle提交} class名称="space-y-4">
          <div>
            <Label htmlFor="twoFactorCode" class名称="mb-2">
              {show返回upCode ? t("twoFactor.verification.backupCode") : t("twoFactor.verification.verificationCode")}
            </Label>
            {show返回upCode ? (
              <Input
                id="twoFactorCode"
                type="text"
                placeholder={t("twoFactor.verification.backupCodePlaceholder")}
                value={twoFactorCode}
                onChange={handle返回upCodeChange}
                class名称="text-center tracking-widest font-mono"
                maxLength={9}
              />
            ) : (
              <div class名称="flex justify-center">
                <InputOTP maxLength={6} value={twoFactorCode} onChange={handleCodeChange}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
            )}
          </div>

          <div class名称="flex items-center space-x-2">
            <Checkbox
              id="rememberDevice"
              checked={rememberDevice}
              onCheckedChange={(checked) => setRememberDevice(checked as boolean)}
            />
            <Label htmlFor="rememberDevice" class名称="text-sm font-normal cursor-pointer">
              {t("twoFactor.verification.rememberDevice")}
            </Label>
          </div>

          <Button
            type="submit"
            class名称="w-full"
            disabled={is提交ting || twoFactorCode.length < (show返回upCode ? 8 : 6)}
          >
            {is提交ting ? t("twoFactor.verification.verifying") : t("twoFactor.verification.verify")}
          </Button>

          {error && (
            <div class名称="text-sm text-destructive text-center bg-destructive/10 p-3 rounded-md">{error}</div>
          )}

          <div class名称="text-center">
            <Button
              type="button"
              variant="link"
              onClick={() => {
                setShow返回upCode(!show返回upCode);
                setTwoFactorCode("");
              }}
              class名称="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {show返回upCode
                ? t("twoFactor.verification.useAuthenticatorCode")
                : t("twoFactor.verification.use返回upCode")}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
