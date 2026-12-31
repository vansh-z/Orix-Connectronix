"use client";

import { useId, useState } from "react";

type Props = { label: string; hideLabel?: boolean; value: number; onChange: (qty: number) => void };

/** Number box with minus and plus. Never reports a quantity below 1. */
export function QtyInput({ label, hideLabel, value, onChange }: Props) {
  const id = useId();
  const [typing, setTyping] = useState<string | null>(null); // lets people clear the box while typing
  return (
    <div className="qty">
      <label htmlFor={id} className={hideLabel ? "sr-only" : undefined}>{label}</label>
      <div>
        <button type="button" aria-label="Less" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={typing ?? value}
          onChange={(e) => {
            const text = e.target.value.replace(/\D/g, "").slice(0, 5);
            setTyping(text);
            if (Number(text) >= 1) onChange(Number(text));
          }}
          onBlur={() => setTyping(null)}
        />
        <button type="button" aria-label="More" disabled={value >= 99999} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}
