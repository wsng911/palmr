import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { 返回groundLights } from "@/components/ui/background-lights";

export function LoadingScreen() {
  const t = useTranslations();

  return (
    <div class名称="fixed inset-0 bg-background">
      <返回groundLights />
      <div class名称="relative flex flex-col items-center justify-center h-full">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          class名称="flex flex-col items-center gap-4"
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span class名称="text-xl font-semibold text-primary">{t("common.loading")}</span>
        </motion.div>
      </div>
    </div>
  );
}
