import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageSquareText, Search, SlidersHorizontal, Video } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { clsx } from "clsx";
import { Button } from "../components/ui/Button";
import { useSettingsStore } from "../store/settings.store";
import { updateMe } from "../services/user.api";
import { deviceSummary, getCachedLocalStream } from "../webrtc/media";
import {
  AGES,
  COUNTRIES,
  GENDERS,
  INTERESTS,
  LANGUAGES,
  MATCH_GENDERS,
  MAX_INTERESTS,
  TOPICS,
} from "../utils/constants";

export default function Preferences() {
  const navigate = useNavigate();
  const {
    mode,
    language,
    interests,
    gender,
    matchGender,
    country,
    topic,
    age,
    ageMin,
    ageMax,
    setMode,
    setLanguage,
    toggleInterest,
    setGender,
    setMatchGender,
    setCountry,
    setTopic,
    setAge,
    setAgeRange,
    markChosen,
  } = useSettingsStore();

  const [hasCamera, setHasCamera] = useState<boolean | null>(null);
  useEffect(() => {
    if (getCachedLocalStream()?.getVideoTracks().length) {
      setHasCamera(true);
      return;
    }
    deviceSummary()
      .then((d) => setHasCamera(d.cameras > 0))
      .catch(() => setHasCamera(false));
  }, []);

  const findSomeone = async (): Promise<void> => {
    markChosen();
    // Best-effort persistence to the profile — local state already holds it.
    void updateMe({ language, interests }).catch(() => {});
    navigate("/matchmaking");
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-strong p-8"
      >
        <h2 className="font-display text-2xl font-semibold text-white">
          Who do you want to meet?
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Optional — leave everything untouched for pure random matching.
        </p>

        {/* Mode */}
        <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Connection
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setMode("video")}
            className={clsx("glass flex flex-col items-center gap-2 py-5", mode === "video" && "chip-active")}
          >
            <Video className="h-6 w-6 text-brand-light" />
            <span className="text-sm font-medium text-white">Video chat</span>
            <span className="text-xs text-slate-500">
              {hasCamera === false
                ? "Receive only — no camera found"
                : "Face-to-face + text"}
            </span>
          </button>
          <button
            onClick={() => setMode("text")}
            className={clsx("glass flex flex-col items-center gap-2 py-5", mode === "text" && "chip-active")}
          >
            <MessageSquareText className="h-6 w-6 text-white/90" />
            <span className="text-sm font-medium text-white">Text chat</span>
            <span className="text-xs text-slate-500">Typing only</span>
          </button>
        </div>

        {/* You are */}
        <p className="mt-6 mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          You are
        </p>
        <div className="flex flex-wrap gap-2">
          {GENDERS.map((option) => (
            <button
              key={option.value}
              onClick={() => setGender(option.value)}
              className={clsx("chip", gender === option.value && "chip-active")}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs text-slate-500">Your age (optional)</span>
            <select
              className="input-dark appearance-none"
              value={age ?? ""}
              onChange={(e) => setAge(e.target.value === "" ? null : Number(e.target.value))}
            >
              <option value="" className="bg-panel">
                Not shared
              </option>
              {AGES.map((n) => (
                <option key={n} value={n} className="bg-panel">
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          Shared only to check the age range your partner asked for — never shown on screen.
        </p>

        {/* Match with */}
        <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Match with
        </p>
        <div className="flex flex-wrap gap-2">
          {MATCH_GENDERS.map((option) => (
            <button
              key={option.value}
              onClick={() => setMatchGender(option.value)}
              className={clsx("chip", matchGender === option.value && "chip-active")}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs text-slate-500">Age range · from</span>
            <select
              className="input-dark appearance-none"
              value={ageMin}
              onChange={(e) => setAgeRange(Number(e.target.value), ageMax)}
            >
              {AGES.filter((n) => n <= ageMax).map((n) => (
                <option key={n} value={n} className="bg-panel">
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-slate-500">Age range · to</span>
            <select
              className="input-dark appearance-none"
              value={ageMax}
              onChange={(e) => setAgeRange(ageMin, Number(e.target.value))}
            >
              {AGES.filter((n) => n >= ageMin).map((n) => (
                <option key={n} value={n} className="bg-panel">
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="mt-3 block">
          <span className="mb-1 block text-xs text-slate-500">Country</span>
          <select
            className="input-dark appearance-none"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            {COUNTRIES.map((c) => (
              <option key={c.value} value={c.value} className="bg-panel">
                {c.label}
              </option>
            ))}
          </select>
        </label>

        {/* Topic */}
        <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Chat topic
        </p>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTopic(t.value)}
              className={clsx("chip", topic === t.value && "chip-active")}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Interests */}
        <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Interests {interests.length > 0 && <span className="text-brand-light">· {interests.length}/{MAX_INTERESTS}</span>}
        </p>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleInterest(tag)}
              className={clsx("chip", interests.includes(tag) && "chip-active")}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Language */}
        <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Language
        </p>
        <select
          className="input-dark appearance-none"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value} className="bg-panel">
              {l.label}
            </option>
          ))}
        </select>

        <p className="mt-4 text-xs text-slate-600">
          Filters are honoured while you search; if nobody fits within 10 seconds they widen
          automatically so you never get stuck waiting.
        </p>

        <Button size="lg" onClick={findSomeone} className="group mt-8 w-full">
          <Search className="h-4 w-4" />
          Find Someone
        </Button>
      </motion.div>
    </div>
  );
}
