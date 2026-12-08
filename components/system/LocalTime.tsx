"use client";

import { useEffect, useState } from "react";

const TIME_ZONE = "Europe/Chisinau";

/**
 * Current time in Chișinău as `HH:MM` plus its UTC offset (`UTC+2` in
 * winter, `UTC+3` in summer — taken from the IANA zone, never hardcoded).
 *
 * Returns placeholders until mounted, so server and client HTML match.
 */
export function useChisinauTime(): { time: string; offset: string } {
  const [value, setValue] = useState({ time: "--:--", offset: "UTC" });

  useEffect(() => {
    let formatter: Intl.DateTimeFormat;
    try {
      formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZoneName: "shortOffset",
      });
    } catch {
      // Very old engines without `shortOffset`: time only.
      formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      });
    }

    const tick = () => {
      const parts = formatter.formatToParts(new Date());
      const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
      const zone = get("timeZoneName").replace(/^GMT/, "UTC");
      setValue({ time: `${get("hour")}:${get("minute")}`, offset: zone === "UTC" || zone === "" ? "UTC" : zone });
    };

    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return value;
}

/** Inline `Chișinău 14:05 (UTC+2)` label for the contact panel and footer. */
export function LocalTime({ label, className }: { label: string; className?: string }) {
  const { time, offset } = useChisinauTime();

  return (
    <span className={className}>
      {label}: <time suppressHydrationWarning>{time}</time> ({offset})
    </span>
  );
}
