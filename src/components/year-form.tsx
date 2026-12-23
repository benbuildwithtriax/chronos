"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

/** Asks for a birth year, and nothing else. The year goes into the URL; it is never stored or sent anywhere. */
export function YearForm({ min, max, initial }: { min: number; max: number; initial?: number }) {
  const router = useRouter();
  const [value, setValue] = useState(initial ? String(initial) : "");
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();
  const errorId = useId();
  const hintId = useId();

  const year = Number(value);
  const sliderValue = Number.isInteger(year) && year >= min && year <= max ? year : Math.round((min + max) / 2);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(value.trim())) {
      setError("Enter a four-digit year, for example 1987.");
      return;
    }
    if (year < min || year > max) {
      setError(`The time machine currently travels between ${min} and ${max}.`);
      return;
    }
    setError(null);
    router.push(`/time-machine/${year}`);
  };

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-xl">
      <label htmlFor={inputId} className="eyebrow">
        Your year of birth
      </label>
      <div className="mt-4 flex items-stretch gap-3">
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          pattern="[0-9]{4}"
          maxLength={4}
          autoComplete="off"
          placeholder="1987"
          value={value}
          onChange={(e) => {
            setValue(e.target.value.replace(/\D/g, ""));
            setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${hintId}${error ? ` ${errorId}` : ""}`}
          className="display w-full min-w-0 border-0 border-b border-line-strong bg-transparent px-0 py-2 text-6xl tabular-nums text-gold placeholder:text-gold/25 focus-visible:border-gold md:text-7xl"
        />
        <button type="submit" className="btn btn-primary shrink-0 px-6" aria-label="Travel to this year">
          <span className="hidden sm:inline">Travel</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={sliderValue}
        onChange={(e) => {
          setValue(e.target.value);
          setError(null);
        }}
        aria-label="Choose a year with the slider"
        className="mt-6 w-full accent-[#c9a55c]"
      />
      <div className="mt-1 flex justify-between text-xs tabular-nums text-dim" aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-4 text-sm text-amber-200">
          {error}
        </p>
      )}
      <p id={hintId} className="mt-4 text-xs leading-relaxed text-dim">
        Only the year is used, and only to open a page. Nothing is saved, tracked or sent to anyone.
      </p>
    </form>
  );
}
