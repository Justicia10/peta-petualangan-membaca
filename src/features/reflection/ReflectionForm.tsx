import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { JOURNAL } from "../../data/journey";
import { STATION_ORDER, STATIONS } from "../../data/stations";
import type { Feeling, GroupReflection, StationId } from "../../types/session";
import { cn } from "../../utils/cn";
import { FeelingSelector } from "../station-4/FeelingSelector";

export interface ReflectionValues {
  feeling: Exclude<Feeling, null>;
  note: string;
  practiceAreas: StationId[];
  commitment: string;
}

interface ReflectionFormProps {
  initial: GroupReflection | null;
  onSave: (values: ReflectionValues) => void;
}

const textareaClass =
  "w-full rounded-input border-2 border-sand bg-surface px-4 py-3 text-[20px] leading-normal focus:border-info focus:outline-none";

export function ReflectionForm({ initial, onSave }: ReflectionFormProps) {
  const [feeling, setFeeling] = useState<Feeling>(initial?.feeling ?? null);
  const [note, setNote] = useState(initial?.note ?? "");
  const [practiceAreas, setPracticeAreas] = useState<StationId[]>(initial?.practiceAreas ?? []);
  const [commitment, setCommitment] = useState(initial?.commitment ?? "");
  const [errors, setErrors] = useState<string[]>([]);

  const toggleArea = (id: StationId) =>
    setPracticeAreas(practiceAreas.includes(id) ? practiceAreas.filter((area) => area !== id) : [...practiceAreas, id]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const problems: string[] = [];
    if (!feeling) problems.push("Pilih perasaan kelompok kalian.");
    if (!note.trim()) problems.push("Ceritakan hal yang paling kalian sukai.");
    if (!commitment.trim()) problems.push("Tulis janji latihan kelompok kalian.");
    setErrors(problems);
    if (problems.length > 0 || !feeling) return;
    onSave({ feeling, note: note.trim(), practiceAreas, commitment: commitment.trim() });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <FeelingSelector legend="Bagaimana perasaan kelompok kalian hari ini?" value={feeling} onChange={setFeeling} />

      <div>
        <label htmlFor="catatan-refleksi" className="mb-1 block text-[20px] font-extrabold">
          {JOURNAL.noteQuestion}
        </label>
        <textarea
          id="catatan-refleksi"
          rows={2}
          maxLength={JOURNAL.maxLength}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className={textareaClass}
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-[20px] font-extrabold">{JOURNAL.practiceQuestion}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {STATION_ORDER.map((id) => {
            const checked = practiceAreas.includes(id);
            return (
              <label
                key={id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-card border-2 px-4 py-2.5 text-[18px] font-bold",
                  checked ? "border-[#8f78b8] bg-lilac" : "border-sand bg-surface",
                )}
              >
                <input type="checkbox" className="size-5 accent-forest" checked={checked} onChange={() => toggleArea(id)} />
                Pos {STATIONS[id].number}: {STATIONS[id].shortTitle}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="komitmen" className="mb-1 block text-[20px] font-extrabold">
          {JOURNAL.commitmentQuestion}
        </label>
        <textarea
          id="komitmen"
          rows={2}
          maxLength={JOURNAL.maxLength}
          value={commitment}
          placeholder={JOURNAL.commitmentPlaceholder}
          onChange={(event) => setCommitment(event.target.value)}
          className={textareaClass}
        />
      </div>

      {errors.length > 0 && (
        <div role="alert" className="rounded-card border-2 border-error/40 bg-peach p-4">
          <p className="font-extrabold">Sedikit lagi:</p>
          <ul className="list-disc pl-6 text-[17px]">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-end">
        <Button type="submit" size="lg" icon={<Save size={22} aria-hidden="true" />}>
          Simpan Jurnal & Selesai
        </Button>
      </div>
    </form>
  );
}
