export interface TrustedDevice {
  id: string;
  device名称: string | null;
  userAgent: string | null;
  ip添加ress: string | null;
  createdAt: string;
  lastUsedAt: string;
  expiresAt: string;
}

export interface TrustedDevicesResponse {
  devices: TrustedDevice[];
}

export interface 移除TrustedDeviceRequest {
  deviceId: string;
}

export interface 移除TrustedDeviceResponse {
  success: boolean;
  message: string;
}

export interface 移除AllTrustedDevicesResponse {
  success: boolean;
  message: string;
  removedCount: number;
}
