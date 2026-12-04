import { Megaphone, Music, VolumeX } from "lucide-react";
import { useAmbientMusic, useAmbientState, useAudioManager, useAudioState } from "../../hooks/useAudio";
import { cn } from "../../utils/cn";

interface ToggleChipProps {
  on: boolean;
  label: string;
  accessibleLabel: string;
  icon: React.ReactNode;
  onToggle: () => void;
  className?: string;
}

/** Tombol nyala/mati ringkas: status ditunjukkan dengan ikon + teks "Nyala/Mati". */
function ToggleChip({ on, label, accessibleLabel, icon, onToggle, className }: ToggleChipProps) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${accessibleLabel}: ${on ? "Nyala" : "Mati"}`}
      onClick={onToggle}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-full border-[3px] bg-surface py-1 pl-3 pr-1.5 text-[15px] font-extrabold",
        on ? "border-grape/40 text-grape-dark hover:border-grape" : "border-sand text-muted hover:border-grape/40",
        className,
      )}
    >
      {on ? icon : <VolumeX size={18} aria-hidden="true" />}
      {label}
      <span className={cn("rounded-full px-2 py-0.5 text-[12px] font-black", on ? "bg-grape-dark text-white" : "bg-sand text-muted")}>
        {on ? "Nyala" : "Mati"}
      </span>
    </button>
  );
}

/** Mengatur suara otomatis pemandu & efek. Tombol speaker tetap bisa diputar manual. */
export function SoundToggle({ className }: { className?: string }) {
  const manager = useAudioManager();
  const { effectsMuted } = useAudioState();
  return (
    <ToggleChip
      on={!effectsMuted}
      label="Pemandu"
      accessibleLabel="Suara Pemandu"
      icon={<Megaphone size={18} aria-hidden="true" />}
      onToggle={() => manager.setEffectsMuted(!effectsMuted)}
      className={className}
    />
  );
}

/** Menyalakan/mematikan musik latar ambience. */
export function MusicToggle({ className }: { className?: string }) {
  const music = useAmbientMusic();
  const { enabled } = useAmbientState();
  return (
    <ToggleChip
      on={enabled}
      label="Musik"
      accessibleLabel="Musik latar"
      icon={<Music size={18} aria-hidden="true" />}
      onToggle={() => music.setEnabled(!enabled)}
      className={className}
    />
  );
}
