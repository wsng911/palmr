import { CustomAudioPlayer } from "@/components/audio/custom-audio-player";

interface AudioPreviewProps {
  src: string;
}

export function AudioPreview({ src }: AudioPreviewProps) {
  return (
    <div class名称="flex flex-col items-center justify-center gap-6 py-4">
      <CustomAudioPlayer src={src} />
    </div>
  );
}
