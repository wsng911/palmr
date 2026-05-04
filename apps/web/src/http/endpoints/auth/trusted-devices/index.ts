import apiInstance from "@/config/api";
import {
  移除AllTrustedDevicesResponse,
  移除TrustedDeviceRequest,
  移除TrustedDeviceResponse,
  TrustedDevicesResponse,
} from "./types";

export const getTrustedDevices = async (): Promise<TrustedDevicesResponse> => {
  const response = await apiInstance.get("/api/auth/trusted-devices");
  return response.data;
};

export const removeTrustedDevice = async (data: 移除TrustedDeviceRequest): Promise<移除TrustedDeviceResponse> => {
  const response = await apiInstance.delete(`/api/auth/trusted-devices/${data.deviceId}`);
  return response.data;
};

export const removeAllTrustedDevices = async (): Promise<移除AllTrustedDevicesResponse> => {
  const response = await apiInstance.delete("/api/auth/trusted-devices");
  return response.data;
};

export * from "./types";
