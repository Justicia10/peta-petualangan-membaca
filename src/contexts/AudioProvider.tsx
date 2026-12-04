import { useEffect, useState, type ReactNode } from "react";
import { AmbientMusic } from "../services/ambientMusic";
import { AudioManager } from "../services/audioManager";
import { AmbientMusicContext, AudioManagerContext } from "./audioStore";

export function AudioProvider({
  children,
  manager,
  ambient,
}: {
  children: ReactNode;
  manager?: AudioManager;
  ambient?: AmbientMusic;
}) {
  const [instance] = useState(() => manager ?? new AudioManager());
  const [music] = useState(() => ambient ?? new AmbientMusic());

  useEffect(() => () => instance.stop(), [instance]);

  useEffect(() => {
    // Musik latar dimulai pada klik/ketukan/tombol pertama (browser melarang autoplay).
    const startOnGesture = () => music.start();
    window.addEventListener("pointerdown", startOnGesture);
    window.addEventListener("keydown", startOnGesture);

    // Musik mengecil saat pemandu atau audio materi sedang berbicara.
    const unsubscribe = instance.subscribe((state) =>
      music.setDucked(state.status === "playing" || state.status === "loading"),
    );

    // Jeda musik ketika tab tidak terlihat.
    const onVisibility = () => music.setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pointerdown", startOnGesture);
      window.removeEventListener("keydown", startOnGesture);
      document.removeEventListener("visibilitychange", onVisibility);
      unsubscribe();
      music.stop();
    };
  }, [instance, music]);

  return (
    <AudioManagerContext.Provider value={instance}>
      <AmbientMusicContext.Provider value={music}>{children}</AmbientMusicContext.Provider>
    </AudioManagerContext.Provider>
  );
}
