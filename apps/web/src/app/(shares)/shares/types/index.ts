export interface 分享s搜索Props {
  searchQuery: string;
  on搜索Change: (value: string) => void;
  on创建分享: () => void;
  total分享s: number;
  filteredCount: number;
}

export interface 分享sTableContainerProps {
  shares: any[];
  on复制Link: (share: any) => void;
  on创建分享: () => void;
  shareManager: any;
}

export interface 分享sModalsProps {
  is创建ModalOpen: boolean;
  on关闭创建Modal: () => void;
  shareToViewDetails: any;
  shareToGenerateLink: any;
  shareManager: any;
  fileManager: any;
  onSuccess: () => void;
  on关闭ViewDetails: () => void;
  on关闭GenerateLink: () => void;
  smtpEnabled?: string;
}
