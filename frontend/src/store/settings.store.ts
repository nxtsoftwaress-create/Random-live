import { create } from "zustand";
import type { MatchMode } from "../types/socket";
import type { Gender } from "../utils/constants";

const KEY = "rl.settings";

interface Persisted {
  mode: MatchMode;
  language: string;
  interests: string[];
  prefsChosen: boolean;
  /** Self-declared, used only so a partner's gender filter can match. */
  gender: Gender;
  /** Who this user wants to meet. */
  matchGender: Gender;
  /** Country to match with ("any" or ISO code). */
  country: string;
  /** Topic to match on ("any" or a topic id). */
  topic: string;
  /** Self-declared age, null when not shared. */
  age: number | null;
  ageMin: number;
  ageMax: number;
}

interface SettingsState extends Persisted {
  audioMuted: boolean;
  videoMuted: boolean;
  hydrate: () => void;
  setMode: (mode: MatchMode) => void;
  setLanguage: (language: string) => void;
  toggleInterest: (tag: string) => void;
  setGender: (gender: Gender) => void;
  setMatchGender: (gender: Gender) => void;
  setCountry: (country: string) => void;
  setTopic: (topic: string) => void;
  setAge: (age: number | null) => void;
  setAgeRange: (min: number, max: number) => void;
  setAudioMuted: (v: boolean) => void;
  setVideoMuted: (v: boolean) => void;
  markChosen: () => void;
}

const DEFAULTS: Persisted = {
  mode: "video",
  language: "any",
  interests: [],
  prefsChosen: false,
  gender: "any",
  matchGender: "any",
  country: "any",
  topic: "any",
  age: null,
  ageMin: 18,
  ageMax: 99,
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...DEFAULTS,
  audioMuted: false,
  videoMuted: false,

  hydrate: () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Persisted>;
        set({
          mode: parsed.mode === "text" ? "text" : "video",
          language: parsed.language ?? DEFAULTS.language,
          interests: Array.isArray(parsed.interests) ? parsed.interests : [],
          prefsChosen: parsed.prefsChosen === true,
          gender: isGender(parsed.gender) ? parsed.gender : DEFAULTS.gender,
          matchGender: isGender(parsed.matchGender) ? parsed.matchGender : DEFAULTS.matchGender,
          country: typeof parsed.country === "string" ? parsed.country : DEFAULTS.country,
          topic: typeof parsed.topic === "string" ? parsed.topic : DEFAULTS.topic,
          age: typeof parsed.age === "number" ? parsed.age : null,
          ageMin: typeof parsed.ageMin === "number" ? parsed.ageMin : DEFAULTS.ageMin,
          ageMax: typeof parsed.ageMax === "number" ? parsed.ageMax : DEFAULTS.ageMax,
        });
      }
    } catch {
      /* ignore */
    }
  },

  setMode: (mode) => save(set, get, { mode }),
  setLanguage: (language) => save(set, get, { language }),
  toggleInterest: (tag) => {
    const { interests } = get();
    save(set, get, {
      interests: interests.includes(tag)
        ? interests.filter((t) => t !== tag)
        : interests.length >= 10
          ? interests
          : [...interests, tag],
    });
  },
  setGender: (gender) => save(set, get, { gender }),
  setMatchGender: (matchGender) => save(set, get, { matchGender }),
  setCountry: (country) => save(set, get, { country }),
  setTopic: (topic) => save(set, get, { topic }),
  setAge: (age) => save(set, get, { age }),
  setAgeRange: (min, max) => {
    // Keep the pair ordered; a reversed range would match nobody.
    const ageMin = Math.min(min, max);
    const ageMax = Math.max(min, max);
    save(set, get, { ageMin, ageMax });
  },
  setAudioMuted: (audioMuted) => set({ audioMuted }),
  setVideoMuted: (videoMuted) => set({ videoMuted }),
  markChosen: () => save(set, get, { prefsChosen: true }),
}));

function isGender(value: unknown): value is Gender {
  return value === "any" || value === "female" || value === "male" || value === "nonbinary";
}

function save(
  set: (partial: Partial<SettingsState>) => void,
  get: () => SettingsState,
  patch: Partial<Persisted>,
): void {
  set(patch);
  const s = get();
  const persisted: Persisted = {
    mode: s.mode,
    language: s.language,
    interests: s.interests,
    prefsChosen: s.prefsChosen,
    gender: s.gender,
    matchGender: s.matchGender,
    country: s.country,
    topic: s.topic,
    age: s.age,
    ageMin: s.ageMin,
    ageMax: s.ageMax,
  };
  localStorage.setItem(KEY, JSON.stringify(persisted));
}

/** The exact `queue_join` payload for the current settings. */
export function buildQueuePayload(): {
  mode: MatchMode;
  language: string;
  interests: string[];
  gender: Gender;
  matchGender: Gender;
  country: string;
  topic: string;
  age: number | null;
  ageMin: number;
  ageMax: number;
} {
  const s = useSettingsStore.getState();
  return {
    mode: s.mode,
    language: s.language,
    interests: s.interests,
    gender: s.gender,
    matchGender: s.matchGender,
    country: s.country,
    topic: s.topic,
    age: s.age,
    ageMin: s.ageMin,
    ageMax: s.ageMax,
  };
}
