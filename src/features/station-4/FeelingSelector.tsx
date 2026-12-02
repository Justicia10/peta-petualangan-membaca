import { FEELINGS } from "../../data/station4";
import type { Feeling } from "../../types/session";
import { cn } from "../../utils/cn";

interface FeelingSelectorProps {
  value: Feeling;
  onChange: (feeling: Exclude<Feeling, null>) => void;
  legend: string;
}

/** Tiga pilihan perasaan dengan ikon + label teks. */
export function FeelingSelector({ value, onChange, legend }: FeelingSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-[20px] font-extrabold">{legend}</legend>
      <div className="grid grid-cols-3 gap-3">
        {FEELINGS.map((feeling) => {
          const selected = value === feeling.id;
          return (
            <label
              key={feeling.id}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-1 rounded-card border-[3px] bg-surface px-2 py-3 text-center shadow-card transition-transform duration-150 hover:-translate-y-0.5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-info",
                selected ? "border-[#8f78b8] bg-lilac" : "border-sand",
              )}
            >
              <input
                type="radio"
                name="perasaan"
                value={feeling.id}
                checked={selected}
                onChange={() => onChange(feeling.id)}
                className="sr-only"
              />
              <span className={cn("text-[44px] leading-none", selected && "animate-wiggle")} aria-hidden="true">
                {feeling.emoji}
              </span>
              <span className="text-[18px] font-extrabold leading-tight">{feeling.label}</span>
              {selected && <span className="text-[14px] font-bold text-[#5f4a85]">✓ Dipilih</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
