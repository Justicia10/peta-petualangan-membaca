import { useEffect, useRef } from "react";
import { Volume2 } from "lucide-react";
import { guideLine } from "../../data/assetManifest";
import { useAudioManager, useAudioState } from "../../hooks/useAudio";
import type { NarrationKey } from "../../types/content";
import { cn } from "../../utils/cn";
import { Mascot } from "../illustrations/Mascot";

interface GuideBubbleProps {
  line: NarrationKey;
  /** Putar suara pemandu otomatis saat muncul (diabaikan jika browser memblokir / suara pemandu mati). */
  autoPlay?: boolean;
  mood?: "wave" | "cheer";
  size?: "md" | "lg";
  className?: string;
  /** Label tombol speaker, mis. "Dengar Pembahasan". */
  listenLabel?: string;
}

/** Maskot pemandu dengan gelembung teks dan tombol dengar (storyboard: voiceover + gelembung teks). */
export function GuideBubble({
  line,
  autoPlay = false,
  mood = "wave",
  size = "md",
  className,
  listenLabel = "Dengar",
}: GuideBubbleProps) {
  const manager = useAudioManager();
  const audio = useAudioState();
  const { text, audioSrc } = guideLine(line);
  const id = `guide:${line}`;
  const played = useRef<string | null>(null);

  useEffect(() => {
    if (!autoPlay || played.current === line) return;
    played.current = line;
    manager.play(audioSrc, id, "effect");
  }, [autoPlay, audioSrc, id, line, manager]);

  const playing = audio.currentId === id && audio.status === "playing";
  const failed = audio.currentId === id && audio.status === "error";

  return (
    <div className={cn("flex items-end gap-3", className)}>
      <Mascot size={size === "lg" ? 130 : 96} mood={mood} className="mascot-float shrink-0" />
      <div className="relative mb-4 flex-1 rounded-[24px] border-[3px] border-ocean/40 bg-surface px-5 py-4 shadow-card">
        <span
          aria-hidden="true"
          className="absolute -left-[13px] bottom-6 size-6 rotate-45 border-b-[3px] border-l-[3px] border-ocean/40 bg-surface"
        />
        <p className="text-[13px] font-extrabold uppercase tracking-wider text-ocean-dark">Pemandu</p>
        <p className={cn("font-bold leading-snug", size === "lg" ? "text-[21px]" : "text-[18px]")} aria-live="polite">
          {text}
        </p>
        {audioSrc && (
          <button
            type="button"
            onClick={() => manager.play(audioSrc, id)}
            className={cn(
              "mt-2 inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[15px] font-extrabold text-white shadow-[0_3px_0_#114a80]",
              playing ? "bg-ocean" : "bg-ocean-dark",
            )}
          >
            <Volume2 size={18} aria-hidden="true" />
            {playing ? "Sedang diputar…" : listenLabel}
          </button>
        )}
        {failed && (
          <p role="alert" className="mt-1 text-[14px] font-semibold text-error">
            Suara belum bisa diputar. Minta guru membacakan, ya.
          </p>
        )}
      </div>
    </div>
  );
}
