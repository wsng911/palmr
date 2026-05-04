import type { AxiosResponse } from "axios";

export interface BaseUser {
  id: string;
  first名称: string;
  last名称: string;
  username: string;
  email: string;
  isAdmin: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface User extends BaseUser {
  image: string | null;
}

export type 登录User = BaseUser;

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface ApiMessageResponse {
  success: boolean;
  message: string;
}

export interface SimpleMessageResponse {
  message: string;
}

export interface GetCurrentUser200 {
  user: User;
}

export interface 登录200 {
  user: 登录User;
}

export interface OidcConfig200 {
  enabled: boolean;
  issuer?: string;
  authUrl?: string;
  scopes?: string[];
}

export interface 登录Body {
  emailOr用户名: string;
  password: string;
}

export interface Request密码ResetBody {
  email: string;
  origin: string;
}

export interface Reset密码Body {
  token: string;
  password: string;
}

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

export interface EnabledAuthProvider {
  id: string;
  name: string;
  display名称: string;
  type: string;
  icon?: string;
  authUrl?: string;
}

export interface NewProvider {
  name: string;
  display名称: string;
  type: "oidc" | "oauth2";
  icon: string;
  clientId: string;
  clientSecret: string;
  issuerUrl?: string;
  scope?: string;
  authorizationEndpoint?: string;
  tokenEndpoint?: string;
  userInfoEndpoint?: string;
}

export interface UpdateProvidersOrderBody {
  providers: Array<{
    id: string;
    sortOrder: number;
  }>;
}

export type AuthProvidersResponse = ApiResponse<AuthProvider[]>;
export type EnabledProvidersResponse = ApiResponse<EnabledAuthProvider[]>;
export type AuthProviderResponse = ApiResponse<AuthProvider>;
export type AuthProviderOrderResponse = ApiMessageResponse;
export type Logout200 = SimpleMessageResponse;
export type Request密码Reset200 = SimpleMessageResponse;
export type Reset密码200 = SimpleMessageResponse;

export type GetEnabledProvidersResult = AxiosResponse<EnabledProvidersResponse>;
export type GetAllProvidersResult = AxiosResponse<AuthProvidersResponse>;
export type 创建ProviderResult = AxiosResponse<AuthProviderResponse>;
export type UpdateProviderResult = AxiosResponse<AuthProviderResponse>;
export type 删除ProviderResult = AxiosResponse<ApiMessageResponse>;
export type UpdateProvidersOrderResult = AxiosResponse<AuthProviderOrderResponse>;
export type 登录Result = AxiosResponse<登录200>;
export type LogoutResult = AxiosResponse<Logout200>;
export type Request密码ResetResult = AxiosResponse<Request密码Reset200>;
export type Reset密码Result = AxiosResponse<Reset密码200>;
export type GetCurrentUserResult = AxiosResponse<GetCurrentUser200>;
export type OIDCConfigResult = AxiosResponse<OidcConfig200>;
export type OIDCConfigData = OidcConfig200;
