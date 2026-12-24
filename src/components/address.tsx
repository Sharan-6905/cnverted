"use client";

import { useState } from "react";

/** The company address. The asterisk crosses it out and writes in where we really are. */
export function Address({ name, lines }: { name: string; lines: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <address className={open ? "open" : undefined}>
      {name}
      <button
        type="button"
        aria-label="Where we actually work"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        *
      </button>
      <div className="where">
        <div className="official">
          {lines.map((line) => (
            <span key={line}>
              <span>{line}</span>
            </span>
          ))}
        </div>
        <p className="actual">
          Okay, actually Indiranagar,
          <br />
          or a random cafe with good Wi-Fi.
        </p>
      </div>
    </address>
  );
}
