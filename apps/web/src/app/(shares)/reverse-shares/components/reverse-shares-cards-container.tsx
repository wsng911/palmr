import { Reverse分享 } from "../hooks/use-reverse-shares";
import { EmptyReverse分享sState } from "./empty-reverse-shares-state";
import { Reverse分享Card } from "./reverse-share-card";

interface Reverse分享sCardsContainerProps {
  reverse分享s: Reverse分享[];
  on复制Link: (reverse分享: Reverse分享) => void;
  on删除: (reverse分享: Reverse分享) => void;
  on编辑: (reverse分享: Reverse分享) => void;
  onGenerateLink: (reverse分享: Reverse分享) => void;
  onViewDetails: (reverse分享: Reverse分享) => void;
  onViewFiles: (reverse分享: Reverse分享) => void;
  onViewQrCode?: (reverse分享: Reverse分享) => void;
  on创建Reverse分享: () => void;
  onUpdateReverse分享?: (id: string, data: any) => Promise<any>;
  onToggleActive?: (id: string, isActive: boolean) => Promise<any>;
  onUpdate密码?: (id: string, data: { has密码: boolean; password?: string }) => Promise<any>;
}

export function Reverse分享sCardsContainer({
  reverse分享s,
  on复制Link,
  on删除,
  on编辑,
  onGenerateLink,
  onViewDetails,
  onViewFiles,
  onViewQrCode,
  on创建Reverse分享,
  onUpdateReverse分享,
  onToggleActive,
  onUpdate密码,
}: Reverse分享sCardsContainerProps) {
  if (reverse分享s.length === 0) {
    return <EmptyReverse分享sState on创建Reverse分享={on创建Reverse分享} />;
  }

  return (
    <div class名称="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reverse分享s.map((reverse分享) => (
        <Reverse分享Card
          key={reverse分享.id}
          reverse分享={reverse分享}
          on复制Link={on复制Link}
          on删除={on删除}
          on编辑={on编辑}
          onGenerateLink={onGenerateLink}
          onViewDetails={onViewDetails}
          onViewFiles={onViewFiles}
          onViewQrCode={onViewQrCode}
          onUpdateReverse分享={onUpdateReverse分享}
          onToggleActive={onToggleActive}
          onUpdate密码={onUpdate密码}
        />
      ))}
    </div>
  );
}
