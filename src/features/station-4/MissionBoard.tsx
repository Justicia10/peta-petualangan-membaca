import { useState } from "react";
import { CheckCircle2, Mic, PencilLine } from "lucide-react";
import { FeedbackPanel } from "../../components/feedback/FeedbackPanel";
import { Button } from "../../components/ui/Button";
import { MISSION } from "../../data/station4";
import type { MissionAnswer, MissionMode } from "../../types/session";
import { cn } from "../../utils/cn";
import { validateMissionText } from "../../utils/mission";

interface MissionBoardProps {
  mission: MissionAnswer;
  completed: boolean;
  onComplete: (mission: MissionAnswer) => void;
}

/** Papan misi tim: pilih cerita ulang (lisan) atau menulis 1–2 kata/kalimat. */
export function MissionBoard({ mission, completed, onComplete }: MissionBoardProps) {
  const [mode, setMode] = useState<MissionMode | null>(mission.mode);
  const [text, setText] = useState(mission.text);
  const [error, setError] = useState<string | null>(null);

  const saveWriting = () => {
    const problem = validateMissionText(text);
    setError(problem);
    if (!problem) onComplete({ mode: "write", text: text.trim() });
  };

  return (
    <section aria-labelledby="judul-misi" className="flex flex-col gap-4 rounded-popup bg-surface p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="judul-misi" className="text-h3 font-extrabold">
          {MISSION.title}
        </h2>
      </div>
      <p className="text-[18px]">{MISSION.description}</p>

      <div role="radiogroup" aria-label="Pilih misi" className="grid grid-cols-2 gap-3">
        {(
          [
            ["oral", MISSION.oral.label, Mic],
            ["write", MISSION.write.label, PencilLine],
          ] as const
        ).map(([value, label, Icon]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={mode === value}
            onClick={() => {
              setMode(value);
              setError(null);
            }}
            className={cn(
              "flex min-h-16 items-center justify-center gap-2 rounded-card border-[3px] text-[20px] font-extrabold",
              mode === value ? "border-[#8f78b8] bg-lilac" : "border-sand bg-surface hover:border-lavender",
            )}
          >
            <Icon size={24} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {mode === "oral" && (
        <div className="flex flex-col gap-3 animate-fade-in">
          <ol className="flex list-decimal flex-col gap-1 pl-6 text-[18px]">
            {MISSION.oral.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {completed && mission.mode === "oral" ? (
            <p className="flex items-center gap-2 font-bold text-success-dark">
              <CheckCircle2 size={22} aria-hidden="true" /> Misi cerita ulang selesai!
            </p>
          ) : (
            <Button onClick={() => onComplete({ mode: "oral", text: "" })} className="self-start">
              {MISSION.oral.confirmLabel}
            </Button>
          )}
        </div>
      )}

      {mode === "write" && (
        <div className="flex flex-col gap-2 animate-fade-in">
          <label htmlFor="tulisan-kelompok" className="text-[18px] font-bold">
            {MISSION.write.instruction}
          </label>
          <textarea
            id="tulisan-kelompok"
            rows={3}
            value={text}
            maxLength={MISSION.write.maxLength}
            placeholder={MISSION.write.placeholder}
            onChange={(event) => {
              setText(event.target.value);
              setError(null);
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "tulisan-error" : undefined}
            className="w-full rounded-input border-2 border-sand bg-surface px-4 py-3 text-[22px] leading-normal focus:border-info focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[15px] text-muted">
              {text.length}/{MISSION.write.maxLength} huruf
            </span>
            <Button onClick={saveWriting}>Simpan Tulisan</Button>
          </div>
          {error && (
            <p id="tulisan-error" role="alert" className="font-bold text-error">
              {error}
            </p>
          )}
          {completed && mission.mode === "write" && !error && (
            <FeedbackPanel kind="correct" message={`Tulisan kalian tersimpan: “${mission.text}”`} />
          )}
        </div>
      )}
    </section>
  );
}
