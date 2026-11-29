import { Music, Music2 } from "lucide-react";
import { useAudioManager, useAudioState } from "../../hooks/useAudio";
import { cn } from "../../utils/cn";

/** Mengatur suara efek (pujian, penyemangat, latar). Audio materi tetap bisa diputar. */
export function SoundToggle({ className }: { className?: string }) {
  const manager = useAudioManager();
  const { effectsMuted } = useAudioState();
  return (
    <button
      type="button"
      aria-pressed={!effectsMuted}
      onClick={() => manager.setEffectsMuted(!effectsMuted)}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-button border-2 border-sand bg-surface px-3 text-[16px] font-bold hover:border-sage",
        className,
      )}
    >
      {effectsMuted ? <Music2 size={20} aria-hidden="true" className="opacity-50" /> : <Music size={20} aria-hidden="true" />}
      {effectsMuted ? "Suara Efek: Mati" : "Suara Efek: Nyala"}
    </button>
  );
}
