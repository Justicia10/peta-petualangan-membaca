import { Music, Music2 } from "lucide-react";
import { useAudioManager, useAudioState } from "../../hooks/useAudio";
import { cn } from "../../utils/cn";

/** Mengatur suara otomatis pemandu & efek. Tombol speaker tetap bisa diputar manual. */
export function SoundToggle({ className }: { className?: string }) {
  const manager = useAudioManager();
  const { effectsMuted } = useAudioState();
  return (
    <button
      type="button"
      aria-pressed={!effectsMuted}
      onClick={() => manager.setEffectsMuted(!effectsMuted)}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border-[3px] border-grape/40 bg-surface px-4 text-[15px] font-extrabold text-grape-dark hover:border-grape",
        className,
      )}
    >
      {effectsMuted ? <Music2 size={20} aria-hidden="true" className="opacity-50" /> : <Music size={20} aria-hidden="true" />}
      {effectsMuted ? "Suara Pemandu: Mati" : "Suara Pemandu: Nyala"}
    </button>
  );
}
