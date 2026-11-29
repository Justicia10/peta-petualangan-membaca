import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUp, Crown } from "lucide-react";
import { Button } from "../../components/ui/Button";
import {
  filledMembers,
  hasErrors,
  MAX_MEMBERS,
  MAX_NAME_LENGTH,
  MIN_MEMBERS,
  moveItem,
  normalizeName,
  validateGroup,
  type GroupFormErrors,
} from "../../utils/groupValidation";
import { cn } from "../../utils/cn";

export interface GroupFormValues {
  groupName: string;
  leader: string;
  members: string[];
  readingOrder: string[];
}

interface GroupSetupFormProps {
  onSubmit: (values: GroupFormValues) => void;
}

const inputClass =
  "w-full rounded-input border-2 border-sand bg-surface px-4 py-2.5 text-[20px] font-semibold placeholder:font-normal placeholder:text-muted/80 focus:border-info focus:outline-none";

/**
 * Formulir regu. Urutan baris anggota = urutan membaca (dapat digeser naik/turun).
 * Ketua dipilih langsung dari baris anggota sehingga selalu salah satu anggota.
 */
export function GroupSetupForm({ onSubmit }: GroupSetupFormProps) {
  const [groupName, setGroupName] = useState("");
  const [rows, setRows] = useState<string[]>(Array(MAX_MEMBERS).fill(""));
  const [leaderIndex, setLeaderIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const leader = leaderIndex === null ? "" : normalizeName(rows[leaderIndex] ?? "");
  const values: GroupFormValues = {
    groupName: normalizeName(groupName),
    leader,
    members: filledMembers(rows),
    readingOrder: filledMembers(rows),
  };
  const errors: GroupFormErrors = submitted ? validateGroup(values) : {};
  const errorList = [
    errors.groupName,
    errors.members,
    ...Object.values(errors.memberFields ?? {}),
    errors.leader,
    errors.readingOrder,
  ].filter(Boolean) as string[];

  const move = (from: number, to: number) => {
    if (to < 0 || to >= rows.length) return;
    setRows(moveItem(rows, from, to));
    if (leaderIndex === from) setLeaderIndex(to);
    else if (leaderIndex === to) setLeaderIndex(from);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(validateGroup(values))) return;
    onSubmit(values);
  };

  const filledCount = values.members.length;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="nama-regu" className="mb-1 block text-h3 font-extrabold">
          Nama regu
        </label>
        <input
          id="nama-regu"
          className={cn(inputClass, errors.groupName && "border-error")}
          value={groupName}
          maxLength={MAX_NAME_LENGTH * 2}
          onChange={(event) => setGroupName(event.target.value)}
          placeholder="Contoh: Regu Pelangi"
          aria-invalid={Boolean(errors.groupName)}
          aria-describedby={errors.groupName ? "nama-regu-error" : undefined}
          autoComplete="off"
        />
        {errors.groupName && (
          <p id="nama-regu-error" className="mt-1 text-[16px] font-bold text-error">
            {errors.groupName}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="text-h3 font-extrabold">Anggota, giliran membaca, dan ketua</legend>
        <p className="mb-3 text-[17px] text-muted">
          Tulis nama panggilan saja ({MIN_MEMBERS}–{MAX_MEMBERS} anggota). Urutan baris adalah urutan membaca. Pilih
          satu ketua.
        </p>
        <ol className="flex flex-col gap-2">
          {rows.map((value, index) => {
            const fieldError = errors.memberFields?.[index];
            const name = normalizeName(value);
            const inputId = `anggota-${index}`;
            return (
              <li key={index} className="flex flex-wrap items-center gap-2">
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-honey text-[18px] font-extrabold"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <label htmlFor={inputId} className="sr-only">
                  Anggota {index + 1} {index >= MIN_MEMBERS ? "(jika ada)" : ""}
                </label>
                <input
                  id={inputId}
                  className={cn(inputClass, "min-w-0 flex-1 py-2", fieldError && "border-error")}
                  value={value}
                  maxLength={MAX_NAME_LENGTH}
                  placeholder={index >= MIN_MEMBERS ? `Anggota ${index + 1} (jika ada)` : `Anggota ${index + 1}`}
                  onChange={(event) => {
                    const next = [...rows];
                    next[index] = event.target.value;
                    setRows(next);
                  }}
                  aria-invalid={Boolean(fieldError)}
                  aria-describedby={fieldError ? `${inputId}-error` : undefined}
                  autoComplete="off"
                />
                <Button
                  variant="secondary"
                  className="min-h-11 px-3"
                  onClick={() => move(index, index - 1)}
                  disabled={index === 0}
                  aria-label={`Naikkan urutan anggota ${index + 1}`}
                  icon={<ArrowUp size={20} aria-hidden="true" />}
                />
                <Button
                  variant="secondary"
                  className="min-h-11 px-3"
                  onClick={() => move(index, index + 1)}
                  disabled={index === rows.length - 1}
                  aria-label={`Turunkan urutan anggota ${index + 1}`}
                  icon={<ArrowDown size={20} aria-hidden="true" />}
                />
                <label
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-button border-2 px-3 text-[16px] font-bold",
                    leaderIndex === index && name ? "border-warning bg-honey/50" : "border-sand bg-surface",
                    !name && "cursor-not-allowed opacity-50",
                  )}
                >
                  <input
                    type="radio"
                    name="ketua"
                    className="size-5 accent-forest"
                    checked={leaderIndex === index}
                    disabled={!name}
                    onChange={() => setLeaderIndex(index)}
                    aria-label={name ? `Pilih ${name} sebagai ketua` : `Anggota ${index + 1} belum diisi`}
                  />
                  <Crown size={18} aria-hidden="true" />
                  Ketua
                </label>
                {fieldError && (
                  <p id={`${inputId}-error`} className="w-full pl-12 text-[16px] font-bold text-error">
                    {fieldError}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-[16px] font-semibold text-muted" aria-live="polite">
          Anggota terisi: {filledCount} orang
        </p>
      </fieldset>

      {errorList.length > 0 && (
        <div role="alert" className="rounded-card border-2 border-error/40 bg-peach p-4">
          <p className="font-extrabold">Ada yang perlu dilengkapi dulu:</p>
          <ul className="list-disc pl-6 text-[17px]">
            {errorList.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-end">
        <Button type="submit" size="lg" icon={<ArrowRight size={22} aria-hidden="true" />}>
          Lanjut ke Peta
        </Button>
      </div>
    </form>
  );
}
