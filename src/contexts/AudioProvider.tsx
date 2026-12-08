import { useEffect, useState, type ReactNode } from "react";
import { MUSIC_FILE, SFX_FILES } from "../data/assetManifest";
import { AudioManager } from "../services/audioManager";
import { BackgroundMusic } from "../services/backgroundMusic";
import { SoundEffects } from "../services/soundEffects";
import { SoundSettingsStore } from "../services/soundSettings";
import { AudioManagerContext, AudioServicesContext, type AudioServices } from "./audioStore";

/** Elemen yang memicu bunyi "pop" saat diklik (CR-09). Tandai `data-sfx="none"` untuk pengecualian. */
const POP_TARGET = 'button, a[href], [role="tab"], label';

export function AudioProvider({
  children,
  manager,
  services,
}: {
  children: ReactNode;
  manager?: AudioManager;
  services?: Partial<Omit<AudioServices, "manager">>;
}) {
  const [value] = useState<AudioServices>(() => {
    const settings = services?.settings ?? new SoundSettingsStore();
    const initial = settings.getState();
    const music = services?.music ?? new BackgroundMusic({ fileSrc: MUSIC_FILE, enabled: initial.music });
    const instance = manager ?? new AudioManager();
    instance.setEffectsMuted(!initial.narration);
    music.setVolume(initial.musicVolume);
    return { manager: instance, music, sfx: services?.sfx ?? new SoundEffects(SFX_FILES), settings };
  });

  useEffect(() => {
    const { manager: audio, music, sfx, settings } = value;

    // Terapkan pengaturan suara setiap kali berubah.
    const unsubscribeSettings = settings.subscribe((state) => {
      audio.setEffectsMuted(!state.narration);
      music.setVolume(state.musicVolume);
      music.setEnabled(state.music);
      if (state.music) music.start();
    });

    // Musik mulai pada interaksi pertama (browser melarang autoplay).
    const startOnGesture = () => {
      if (settings.getState().music) music.start();
    };
    // Bunyi "pop" lembut saat tombol ditekan.
    const popOnClick = (event: MouseEvent) => {
      if (!settings.getState().buttons) return;
      const target = event.target instanceof Element ? event.target.closest(POP_TARGET) : null;
      if (!target || target.closest('[data-sfx="none"]')) return;
      if (target instanceof HTMLButtonElement && target.disabled) return;
      sfx.play("pop");
    };
    window.addEventListener("pointerdown", startOnGesture);
    window.addEventListener("keydown", startOnGesture);
    window.addEventListener("click", popOnClick, true);

    // Musik mengecil saat pemandu, cerita, atau umpan balik sedang diputar.
    const unsubscribeAudio = audio.subscribe((state) =>
      music.setDucked(state.status === "playing" || state.status === "loading"),
    );

    const onVisibility = () => music.setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pointerdown", startOnGesture);
      window.removeEventListener("keydown", startOnGesture);
      window.removeEventListener("click", popOnClick, true);
      document.removeEventListener("visibilitychange", onVisibility);
      unsubscribeSettings();
      unsubscribeAudio();
      music.stop();
      audio.stop();
    };
  }, [value]);

  return (
    <AudioManagerContext.Provider value={value.manager}>
      <AudioServicesContext.Provider value={value}>{children}</AudioServicesContext.Provider>
    </AudioManagerContext.Provider>
  );
}
