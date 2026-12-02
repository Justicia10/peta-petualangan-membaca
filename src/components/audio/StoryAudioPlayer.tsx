import { Pause, Play, RotateCcw, VolumeX } from "lucide-react";
import { useAudioManager, useAudioState } from "../../hooks/useAudio";
import { Button } from "../ui/Button";

interface StoryAudioPlayerProps {
  src?: string;
  id: string;
  title: string;
}

/** Pemutar narasi dengan Putar / Jeda / Ulang. Jika aset belum ada, tampil pesan fallback. */
export function StoryAudioPlayer({ src, id, title }: StoryAudioPlayerProps) {
  const manager = useAudioManager();
  const audio = useAudioState();

  if (!src) {
    return (
      <div className="flex items-center gap-3 rounded-card border-2 border-dashed border-sand bg-cream/60 px-4 py-3 text-[16px] text-muted">
        <VolumeX size={22} aria-hidden="true" className="shrink-0" />
        <p>
          <span className="font-bold">Audio narasi belum tersedia.</span> Guru atau ketua dapat membacakan cerita.
        </p>
      </div>
    );
  }

  const isCurrent = audio.currentId === id;
  const status = isCurrent ? audio.status : "idle";
  const playing = status === "playing";
  const paused = status === "paused";

  const onPlayPause = () => {
    if (playing) manager.pause();
    else if (paused) manager.resume();
    else manager.play(src, id);
  };

  return (
    <div className="flex flex-wrap items-center gap-3" aria-label={`Audio narasi ${title}`} role="group">
      <Button
        variant="ocean"
        onClick={onPlayPause}
        icon={playing ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
      >
        {playing ? "Jeda" : paused ? "Lanjut Putar" : "Dengarkan Cerita"}
      </Button>
      <Button
        variant="secondary"
        onClick={() => (isCurrent ? manager.replay() : manager.play(src, id))}
        icon={<RotateCcw size={20} aria-hidden="true" />}
      >
        Ulang
      </Button>
      <span className="text-[15px] font-semibold text-muted" aria-live="polite">
        {status === "loading" && "Memuat suara…"}
        {status === "playing" && "Sedang diputar"}
        {status === "paused" && "Dijeda"}
        {status === "ended" && "Selesai diputar"}
      </span>
      {status === "error" && (
        <p role="alert" className="w-full text-[15px] font-semibold text-error">
          Suara cerita belum bisa diputar. Guru atau ketua dapat membacakan cerita.
        </p>
      )}
    </div>
  );
}
