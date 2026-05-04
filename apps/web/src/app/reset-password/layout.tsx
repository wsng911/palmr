import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

interface LayoutProps {
  children: React.ReactNode;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return {
    title: `${t("reset密码.pageTitle")} `,
  };
}

export default function Reset密码Layout({ children }: LayoutProps) {
  return <>{children}</>;
}
