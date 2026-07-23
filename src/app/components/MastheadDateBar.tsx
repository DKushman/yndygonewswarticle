"use client";

import { useEffect, useState } from "react";

function formatParts(date: Date) {
  return {
    weekday: date.toLocaleDateString("en-US", { weekday: "long" }),
    date: date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  };
}

/** Weekday · date · location — refreshes so the current day stays accurate. */
export function MastheadDateBar({ location = "Berlin, Germany" }: { location?: string }) {
  const [parts, setParts] = useState(() => formatParts(new Date()));

  useEffect(() => {
    const tick = () => setParts(formatParts(new Date()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="border-t border-b border-foreground mt-2 py-0.5 grid grid-cols-3 items-center">
      <span className="justify-self-start font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground/80">
        {parts.weekday}
      </span>
      <span className="justify-self-center text-center font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground/80">
        {parts.date}
      </span>
      <span className="justify-self-end font-['Libre_Baskerville'] text-[11px] leading-[1.35] text-foreground/80">
        {location}
      </span>
    </div>
  );
}
