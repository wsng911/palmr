"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { renderIconBy名称 } from "@/components/ui/icon-picker";
import { useAppInfo } from "@/contexts/app-info-context";
import { getEnabledProviders } from "@/http/endpoints";
import type { EnabledAuthProvider } from "@/http/endpoints/auth/types";

interface MultiProviderButtonsProps {
  showSeparator?: boolean;
}

export function MultiProviderButtons({ showSeparator = true }: MultiProviderButtonsProps) {
  const [providers, setProviders] = useState<EnabledAuthProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const { firstAccess } = useAppInfo();

  const loadProviders = async () => {
    try {
      setLoading(true);
      const response = await getEnabledProviders();
      const data = response.data;

      if (data.success) {
        setProviders(data.data || []);
      } else {
        console.error("Failed to load providers");
      }
    } catch (error) {
      console.error("Error loading providers:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (firstAccess) {
      setLoading(false);
      return;
    }

    loadProviders();
  }, [firstAccess]);

  const handleProvider登录 = (provider: EnabledAuthProvider) => {
    if (!provider.authUrl) {
      toast.error(`${provider.display名称} is not properly configured`);
      return;
    }

    window.location.href = provider.authUrl;
  };

  if (firstAccess) {
    return null;
  }

  if (loading) {
    return (
      <div class名称="space-y-2">
        <div class名称="h-10 bg-muted animate-pulse rounded-md" />
      </div>
    );
  }

  if (providers.length === 0) {
    return null;
  }

  return (
    <div class名称="space-y-3">
      {showSeparator && (
        <div class名称="relative">
          <div class名称="absolute inset-0 flex items-center">
            <span class名称="w-full border-t" />
          </div>
          <div class名称="relative flex justify-center text-xs uppercase">
            <span class名称="bg-background px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>
      )}

      <div class名称="space-y-2">
        {providers.map((provider) => (
          <Button
            key={provider.id}
            variant="outline"
            class名称="w-full"
            onClick={() => handleProvider登录(provider)}
            type="button"
          >
            <div class名称="flex items-center gap-2">
              {provider.icon && <span class名称="text-lg">{renderIconBy名称(provider.icon)}</span>}
              <span>Continue with {provider.display名称}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
