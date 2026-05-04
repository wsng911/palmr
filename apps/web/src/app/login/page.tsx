"use client";

import { motion } from "framer-motion";

import { LanguageSwitcher } from "@/components/general/language-switcher";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { DefaultFooter } from "@/components/ui/default-footer";
import { useAppInfo } from "@/contexts/app-info-context";
import { 登录Form } from "./components/login-form";
import { 登录Header } from "./components/login-header";
import { RegisterForm } from "./components/register-form";
import { Static返回groundLights } from "./components/static-background-lights";
import { TwoFactorVerification } from "./components/two-factor-verification";
import { use登录 } from "./hooks/use-login";

export default function 登录Page() {
  const login = use登录();
  const { firstAccess } = useAppInfo();

  if (login.isAuthenticated === null || login.isAuthenticated === true) {
    return <LoadingScreen />;
  }

  return (
    <div class名称="relative flex flex-col h-screen">
      <div class名称="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>

      <div class名称="container mx-auto max-w-7xl px-6 flex-grow">
        <Static返回groundLights />
        <div class名称="relative flex h-full w-full items-center justify-center">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            class名称="flex w-full max-w-sm flex-col gap-4 rounded-lg bg-background/60 backdrop-blur-md px-8 pb-10 pt-6 shadow-lg border"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <登录Header firstAccess={firstAccess as boolean} />
            {firstAccess ? (
              <RegisterForm isVisible={login.isVisible} onToggleVisibility={login.toggleVisibility} />
            ) : login.requiresTwoFactor ? (
              <TwoFactorVerification
                twoFactorCode={login.twoFactorCode}
                setTwoFactorCode={login.setTwoFactorCode}
                on提交={login.onTwoFactor提交}
                error={login.error}
                is提交ting={login.is提交ting}
              />
            ) : (
              <登录Form
                error={login.error}
                isVisible={login.isVisible}
                on提交={login.on提交}
                onToggleVisibility={login.toggleVisibility}
                passwordAuthEnabled={login.passwordAuthEnabled}
                authConfigLoading={login.authConfigLoading}
              />
            )}
          </motion.div>
        </div>
      </div>
      <DefaultFooter />
    </div>
  );
}
