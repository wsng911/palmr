import apiInstance from "@/config/api";
import type {
  CompleteTwoFactor登录Request,
  DisableTwoFactorRequest,
  DisableTwoFactorResponse,
  Generate返回upCodesResponse,
  TwoFactorSetupRequest,
  TwoFactorSetupResponse,
  TwoFactor状态,
  VerifySetupRequest,
  VerifySetupResponse,
  VerifyTokenRequest,
  VerifyTokenResponse,
} from "./types";

export const generate2FASetup = async (data?: TwoFactorSetupRequest) => {
  return apiInstance.post<TwoFactorSetupResponse>("/api/auth/2fa/setup", data);
};

export const verifyTwoFactorSetup = async (data: VerifySetupRequest) => {
  return apiInstance.post<VerifySetupResponse>("/api/auth/2fa/verify-setup", data);
};

export const verifyTwoFactorToken = async (data: VerifyTokenRequest) => {
  return apiInstance.post<VerifyTokenResponse>("/api/auth/2fa/verify", data);
};

export const disableTwoFactor = async (data: DisableTwoFactorRequest) => {
  return apiInstance.post<DisableTwoFactorResponse>("/api/auth/2fa/disable", data);
};

export const generate返回upCodes = async () => {
  return apiInstance.post<Generate返回upCodesResponse>("/api/auth/2fa/backup-codes");
};

export const getTwoFactor状态 = async () => {
  return apiInstance.get<TwoFactor状态>("/api/auth/2fa/status");
};

export const completeTwoFactor登录 = async (data: CompleteTwoFactor登录Request) => {
  return apiInstance.post("/api/auth/2fa/login", data);
};
