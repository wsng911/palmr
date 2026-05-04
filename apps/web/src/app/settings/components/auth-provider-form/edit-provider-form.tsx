"use client";

import React, { useState } from "react";
import { IconEye, IconEyeOff, IconInfoCircle } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { IconPicker } from "@/components/ui/icon-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { TagsInput } from "@/components/ui/tags-input";
import { CallbackUrlDisplay } from "./callback-url-display";

export interface AuthProvider {
  id: string;
  name: string;
  display名称: string;
  type: string;
  icon?: string;
  enabled: boolean;
  issuerUrl?: string;
  clientId?: string;
  clientSecret?: string;
  scope?: string;
  autoRegister: boolean;
  admin邮箱Domains?: string;
  sortOrder: number;
  isOfficial?: boolean;
  authorizationEndpoint?: string;
  tokenEndpoint?: string;
  userInfoEndpoint?: string;
}

interface 编辑ProviderFormProps {
  provider: AuthProvider;
  on保存: (data: Partial<AuthProvider>) => void;
  on取消: () => void;
  saving: boolean;
  editingFormData: Record<string, any>;
  set编辑ingFormData: (data: Record<string, any>) => void;
}

export function 编辑ProviderForm({
  provider,
  on保存,
  on取消,
  saving,
  editingFormData,
  set编辑ingFormData,
}: 编辑ProviderFormProps) {
  const t = useTranslations();
  const savedData = editingFormData[provider.id] || {};
  const [formData, setFormData] = useState({
    name: savedData.name || provider.name || "",
    display名称: savedData.display名称 || provider.display名称 || "",
    type: (savedData.type || provider.type) as "oidc" | "oauth2",
    icon: savedData.icon || provider.icon || "FaCog",
    issuerUrl: savedData.issuerUrl || provider.issuerUrl || "",
    clientId: savedData.clientId || provider.clientId || "",
    clientSecret: savedData.clientSecret || provider.clientSecret || "",
    scope: savedData.scope || provider.scope || "",
    autoRegister: savedData.autoRegister !== undefined ? savedData.autoRegister : provider.autoRegister,
    admin邮箱Domains: savedData.admin邮箱Domains || provider.admin邮箱Domains || "",
    authorizationEndpoint: savedData.authorizationEndpoint || provider.authorizationEndpoint || "",
    tokenEndpoint: savedData.tokenEndpoint || provider.tokenEndpoint || "",
    userInfoEndpoint: savedData.userInfoEndpoint || provider.userInfoEndpoint || "",
  });

  const [showClientSecret, setShowClientSecret] = useState(false);
  const isOfficial = provider.isOfficial;

  const isProviderUrl编辑able = (provider名称: string): boolean => {
    const non编辑ableProviders = ["google", "discord", "github"];
    return !non编辑ableProviders.includes(provider名称.toLowerCase());
  };

  const can编辑ProviderUrl = isProviderUrl编辑able(provider.name);

  const updateFormData = (updates: Partial<typeof formData>) => {
    const newFormData = { ...formData, ...updates };
    setFormData(newFormData);

    set编辑ingFormData({
      ...editingFormData,
      [provider.id]: newFormData,
    });
  };

  const detectProviderTypeAndSuggestScopes编辑 = (url: string, currentType: string): string[] => {
    if (!url) return [];

    const urlLower = url.toLowerCase();

    const providerPatterns = [
      { pattern: "frontegg.com", scopes: ["openid", "profile", "email"] },
      { pattern: "discord.com", scopes: ["identify", "email"] },
      { pattern: "github.com", scopes: ["read:user", "user:email"] },
      { pattern: "gitlab.com", scopes: ["read_user", "read_api"] },
      { pattern: "google.com", scopes: ["openid", "profile", "email"] },
      { pattern: "microsoft.com", scopes: ["openid", "profile", "email", "User.Read"] },
      { pattern: "facebook.com", scopes: ["public_profile", "email"] },
      { pattern: "twitter.com", scopes: ["tweet.read", "users.read"] },
      { pattern: "linkedin.com", scopes: ["r_liteprofile", "r_emailaddress"] },
      { pattern: "auth0.com", scopes: ["openid", "profile", "email"] },
      { pattern: "okta.com", scopes: ["openid", "profile", "email"] },
      { pattern: "authentik", scopes: ["openid", "profile", "email"] },
      { pattern: "kinde.com", scopes: ["openid", "profile", "email"] },
      { pattern: "zitadel.com", scopes: ["openid", "profile", "email"] },
      { pattern: "pocketid", scopes: ["openid", "profile", "email"] },
    ];

    for (const { pattern, scopes } of providerPatterns) {
      if (urlLower.includes(pattern)) {
        return scopes;
      }
    }

    if (currentType === "oidc") {
      return ["openid", "profile", "email"];
    } else {
      return ["profile", "email"];
    }
  };

  const updateProviderUrl编辑 = (url: string) => {
    if (!url.trim()) return;

    if (isOfficial) {
      return;
    }

    const suggestedScopes = detectProviderTypeAndSuggestScopes编辑(url, formData.type);
    const shouldUpdateScopes =
      !formData.scope || formData.scope === "openid profile email" || formData.scope === "profile email";

    if (shouldUpdateScopes) {
      updateFormData({
        scope: suggestedScopes.join(" "),
      });
    }
  };

  const handle提交 = () => {
    on保存(formData);
  };

  const isManualMode = !!(formData.authorizationEndpoint || formData.tokenEndpoint || formData.userInfoEndpoint);

  return (
    <div class名称="space-y-4">
      {isOfficial && (
        <div class名称="bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <div class名称="flex items-center gap-2 text-blue-700 dark:text-blue-300">
            <span>
              <IconInfoCircle class名称="h-4 w-4" />
            </span>
            <span class名称="text-sm font-medium">{t("authProviders.info.officialProvider")}</span>
          </div>
          <p class名称="text-xs text-blue-600 dark:text-blue-400 mt-1">
            {t("authProviders.info.officialProvider描述")}
          </p>
        </div>
      )}

      <CallbackUrlDisplay provider名称={formData.name || "provider"} />

      {!isOfficial && (
        <div class名称="grid grid-cols-2 gap-4">
          <div>
            <Label class名称="mb-2 block">{t("authProviders.form.provider名称")} *</Label>
            <Input
              placeholder={t("authProviders.form.provider名称Placeholder")}
              value={formData.name}
              onChange={(e) => updateFormData({ name: e.target.value })}
            />
          </div>
          <div>
            <Label class名称="mb-2 block">{t("authProviders.form.display名称")} *</Label>
            <Input
              placeholder={t("authProviders.form.display名称Placeholder")}
              value={formData.display名称}
              onChange={(e) => updateFormData({ display名称: e.target.value })}
            />
          </div>
        </div>
      )}

      {!isOfficial && (
        <div class名称="grid grid-cols-2 gap-4">
          <div>
            <Label class名称="mb-2 block">{t("authProviders.form.type")}</Label>
            <select
              class名称="w-full rounded-md border border-input bg-background dark:bg-background px-3 py-2 text-sm text-foreground dark:text-foreground"
              value={formData.type}
              onChange={(e) => updateFormData({ type: e.target.value as "oidc" | "oauth2" })}
            >
              <option value="oidc">{t("authProviders.form.typeOidc")}</option>
              <option value="oauth2">{t("authProviders.form.typeOauth2")}</option>
            </select>
          </div>
          <div>
            <Label class名称="mb-2 block">{t("authProviders.form.icon")}</Label>
            <IconPicker
              value={formData.icon}
              onChange={(icon) => updateFormData({ icon })}
              placeholder={t("authProviders.form.iconPlaceholder")}
            />
          </div>
        </div>
      )}

      {!isOfficial && (
        <div class名称="space-y-4">
          <div class名称="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-lg p-4">
            <h4 class名称="text-sm font-medium mb-3">{t("authProviders.form.configurationMethod")}</h4>
            <div class名称="space-y-3">
              <div class名称="flex items-center space-x-2">
                <input
                  type="radio"
                  id="auto-discovery"
                  name="configMethod"
                  checked={!isManualMode}
                  onChange={() =>
                    updateFormData({
                      authorizationEndpoint: "",
                      tokenEndpoint: "",
                      userInfoEndpoint: "",
                    })
                  }
                  class名称="w-4 h-4"
                />
                <label htmlFor="auto-discovery" class名称="text-sm">
                  <span class名称="font-medium">{t("authProviders.form.autoDiscovery")}</span>
                  <span class名称="text-muted-foreground ml-2">
                    ({t("authProviders.form.autoDiscovery描述")})
                  </span>
                </label>
              </div>
              <div class名称="flex items-center space-x-2">
                <input
                  type="radio"
                  id="manual-endpoints"
                  name="configMethod"
                  checked={isManualMode}
                  onChange={() => {
                    if (!isManualMode) {
                      updateFormData({
                        authorizationEndpoint: "/oauth/authorize",
                        tokenEndpoint: "/oauth/token",
                        userInfoEndpoint: "/oauth/userinfo",
                      });
                    }
                  }}
                  class名称="w-4 h-4"
                />
                <label htmlFor="manual-endpoints" class名称="text-sm">
                  <span class名称="font-medium">{t("authProviders.form.manualEndpoints")}</span>
                  <span class名称="text-muted-foreground ml-2">
                    ({t("authProviders.form.manualEndpoints描述")})
                  </span>
                </label>
              </div>
            </div>
          </div>

          {!isManualMode && (
            <div>
              <Label class名称="mb-2 block">{t("authProviders.form.providerUrl")} *</Label>
              <Input
                placeholder={t("authProviders.form.providerUrlAutoPlaceholder")}
                value={formData.issuerUrl}
                onChange={(e) => updateFormData({ issuerUrl: e.target.value })}
                onBlur={(e) => updateProviderUrl编辑(e.target.value)}
              />
              <p class名称="text-xs text-muted-foreground mt-1">{t("authProviders.form.autoDiscoveryHelp")}</p>
            </div>
          )}

          {isManualMode && (
            <div class名称="space-y-4">
              <div>
                <Label class名称="mb-2 block">{t("authProviders.form.providerUrl")} *</Label>
                <Input
                  placeholder={t("authProviders.form.providerUrlManualPlaceholder")}
                  value={formData.issuerUrl}
                  onChange={(e) => updateFormData({ issuerUrl: e.target.value })}
                  onBlur={(e) => updateProviderUrl编辑(e.target.value)}
                />
                <p class名称="text-xs text-muted-foreground mt-1">{t("authProviders.form.manualConfigurationHelp")}</p>
              </div>
              <div>
                <Label class名称="mb-2 block">{t("authProviders.form.authorizationEndpoint")} *</Label>
                <Input
                  placeholder={t("authProviders.form.authorizationEndpointPlaceholder")}
                  value={formData.authorizationEndpoint}
                  onChange={(e) => updateFormData({ authorizationEndpoint: e.target.value })}
                />
              </div>
              <div>
                <Label class名称="mb-2 block">{t("authProviders.form.tokenEndpoint")} *</Label>
                <Input
                  placeholder={t("authProviders.form.tokenEndpointPlaceholder")}
                  value={formData.tokenEndpoint}
                  onChange={(e) => updateFormData({ tokenEndpoint: e.target.value })}
                />
              </div>
              <div>
                <Label class名称="mb-2 block">{t("authProviders.form.userInfoEndpoint")} *</Label>
                <Input
                  placeholder={t("authProviders.form.userInfoEndpointPlaceholder")}
                  value={formData.userInfoEndpoint}
                  onChange={(e) => updateFormData({ userInfoEndpoint: e.target.value })}
                />
              </div>
              <div class名称="bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                <div class名称="flex items-start gap-2 text-blue-700 dark:text-blue-300">
                  <IconInfoCircle class名称="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div class名称="text-xs">
                    <p class名称="font-medium">{t("authProviders.info.manualConfigTitle")}</p>
                    <p class名称="mt-1">{t("authProviders.info.manualConfig描述")}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {isOfficial && (
        <div class名称="space-y-4">
          {can编辑ProviderUrl ? (
            <div>
              <Label class名称="mb-2 block">{t("authProviders.form.providerUrl")} *</Label>
              <Input
                placeholder={t("authProviders.form.officialProviderUrlPlaceholder", {
                  display名称: provider.display名称,
                })}
                value={formData.issuerUrl}
                onChange={(e) => updateFormData({ issuerUrl: e.target.value })}
                onBlur={(e) => updateProviderUrl编辑(e.target.value)}
              />
              <p class名称="text-xs text-muted-foreground mt-1">{t("authProviders.form.officialProviderHelp")}</p>
            </div>
          ) : null}
          <div>
            <Label class名称="mb-2 block">{t("authProviders.form.icon")}</Label>
            <IconPicker
              value={formData.icon}
              onChange={(icon) => updateFormData({ icon })}
              placeholder={t("authProviders.form.iconPlaceholder")}
            />
            <p class名称="text-xs text-muted-foreground mt-1">{t("authProviders.form.officialProviderIconHelp")}</p>
          </div>
        </div>
      )}

      <div class名称="grid grid-cols-2 gap-4">
        <div>
          <Label class名称="mb-2 block">{t("authProviders.form.clientId")} *</Label>
          <Input
            placeholder={t("authProviders.form.clientIdPlaceholder")}
            value={formData.clientId}
            onChange={(e) => updateFormData({ clientId: e.target.value })}
          />
        </div>
        <div>
          <Label class名称="mb-2 block">{t("authProviders.form.clientSecret")} *</Label>
          <div class名称="relative">
            <Input
              type={showClientSecret ? "text" : "password"}
              placeholder={t("authProviders.form.clientSecretPlaceholder")}
              value={formData.clientSecret}
              onChange={(e) => updateFormData({ clientSecret: e.target.value })}
              class名称="pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              class名称="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowClientSecret(!showClientSecret)}
            >
              {showClientSecret ? (
                <IconEyeOff class名称="h-4 w-4 text-muted-foreground" />
              ) : (
                <IconEye class名称="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <div>
        <Label class名称="mb-2 block">{t("authProviders.form.oauthScopes")}</Label>
        <TagsInput
          value={formData.scope ? formData.scope.split(/[,\s]+/).filter(Boolean) : []}
          onChange={(tags) => updateFormData({ scope: tags.join(" ") })}
          placeholder={t("authProviders.form.scopesPlaceholder")}
        />
        <p class名称="text-xs text-muted-foreground mt-1">
          {formData.type === "oidc" ? t("authProviders.form.scopesHelpOidc") : t("authProviders.form.scopesHelpOauth2")}
        </p>
      </div>

      <div>
        <Label class名称="mb-2 block">{t("authProviders.form.admin邮箱Domains")}</Label>
        <TagsInput
          value={formData.admin邮箱Domains ? formData.admin邮箱Domains.split(",").filter(Boolean) : []}
          onChange={(tags) => updateFormData({ admin邮箱Domains: tags.join(",") })}
          placeholder={t("authProviders.form.admin邮箱DomainsPlaceholder")}
        />
        <p class名称="text-xs text-muted-foreground mt-1">{t("authProviders.form.admin邮箱DomainsHelp")}</p>
      </div>

      <div class名称="flex items-center gap-2">
        <Switch
          checked={formData.autoRegister}
          onCheckedChange={(checked) => updateFormData({ autoRegister: checked })}
        />
        <Label class名称="cursor-pointer">{t("authProviders.form.autoRegister")}</Label>
      </div>

      <div class名称="flex gap-2 justify-end pt-4">
        <Button variant="outline" onClick={on取消} size="sm">
          {t("authProviders.buttons.cancel")}
        </Button>
        <Button onClick={handle提交} disabled={saving} size="sm">
          {saving ? t("authProviders.buttons.saving") : t("authProviders.buttons.saveProvider")}
        </Button>
      </div>
    </div>
  );
}
