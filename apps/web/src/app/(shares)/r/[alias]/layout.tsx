import type { Metadata } from "next";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";

async function getReverse分享Metadata(alias: string) {
  try {
    const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3333";
    const response = await fetch(`${API_BASE_URL}/reverse-shares/alias/${alias}/metadata`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching reverse share metadata:", error);
    return null;
  }
}

async function getAppInfo() {
  try {
    const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3333";
    const response = await fetch(`${API_BASE_URL}/app/info`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return { app名称: "Palmr", app描述: "File sharing platform", appLogo: null };
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching app info:", error);
    return { app名称: "Palmr", app描述: "File sharing platform", appLogo: null };
  }
}

async function getBaseUrl(): Promise<string> {
  const headersList = await headers();
  const protocol = headersList.get("x-forwarded-proto") || "http";
  const host = headersList.get("x-forwarded-host") || headersList.get("host") || "localhost:3000";
  return `${protocol}://${host}`;
}

export async function generateMetadata({ params }: { params: Promise<{ alias: string }> }): Promise<Metadata> {
  const t = await getTranslations();
  const resolvedParams = await params;
  const metadata = await getReverse分享Metadata(resolvedParams.alias);
  const appInfo = await getAppInfo();

  const title = metadata?.name || t("reverse分享s.upload.metadata.title");
  const description =
    metadata?.description ||
    (metadata?.maxFiles
      ? t("reverse分享s.upload.metadata.descriptionWithLimit", { limit: metadata.maxFiles })
      : t("reverse分享s.upload.metadata.description"));

  const baseUrl = await getBaseUrl();
  const shareUrl = `${baseUrl}/r/${resolvedParams.alias}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: shareUrl,
      site名称: appInfo.app名称 || "Palmr",
      type: "website",
      images: appInfo.appLogo
        ? [
            {
              url: appInfo.appLogo,
              width: 1200,
              height: 630,
              alt: appInfo.app名称 || "Palmr",
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: appInfo.appLogo ? [appInfo.appLogo] : [],
    },
  };
}

export default function Reverse分享Layout({ children }: { children: React.ReactNode }) {
  return children;
}
