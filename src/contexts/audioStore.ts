import { createContext } from "react";
import type { AudioManager } from "../services/audioManager";
import type { BackgroundMusic } from "../services/backgroundMusic";
import type { SoundEffects } from "../services/soundEffects";
import type { SoundSettingsStore } from "../services/soundSettings";

export interface AudioServices {
  manager: AudioManager;
  music: BackgroundMusic;
  sfx: SoundEffects;
  settings: SoundSettingsStore;
}

export const AudioManagerContext = createContext<AudioManager | null>(null);
export const AudioServicesContext = createContext<AudioServices | null>(null);
