import { createContext } from "react";
import type { AmbientMusic } from "../services/ambientMusic";
import type { AudioManager } from "../services/audioManager";

export const AudioManagerContext = createContext<AudioManager | null>(null);
export const AmbientMusicContext = createContext<AmbientMusic | null>(null);
