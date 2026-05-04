export interface TwoFactorSetupRequest {
  app名称?: string;
}

export interface 返回upCode {
  code: string;
  used: boolean;
}

export interface TwoFactorSetupResponse {
  secret: string;
  qrCode: string;
  manualEntryKey: string;
  backupCodes: 返回upCode[];
}

export interface VerifySetupRequest {
  token: string;
  secret: string;
}

export interface VerifySetupResponse {
  success: boolean;
  backupCodes: string[];
}

export interface VerifyTokenRequest {
  token: string;
}

export interface VerifyTokenResponse {
  success: boolean;
  method: "totp" | "backup";
}

export interface DisableTwoFactorRequest {
  password: string;
}

export interface DisableTwoFactorResponse {
  success: boolean;
}

export interface Generate返回upCodesResponse {
  backupCodes: string[];
}

export interface TwoFactor状态 {
  enabled: boolean;
  verified: boolean;
  available返回upCodes: number;
}

export interface CompleteTwoFactor登录Request {
  userId: string;
  token: string;
  rememberDevice?: boolean;
}

export interface 登录Response {
  user?: {
    id: string;
    first名称: string;
    last名称: string;
    username: string;
    email: string;
    image?: string | null;
    isAdmin: boolean;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  };
  requiresTwoFactor?: boolean;
  userId?: string;
  message?: string;
}
