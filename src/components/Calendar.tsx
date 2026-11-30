"use client";

import { useEffect, useState } from "react";
import type { Gig } from "@/data";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

const todayKey = () => new Date().toISOString().slice(0, 10);

/** 구글 캘린더 "일정 추가" 링크 (종일 일정) */
function gcal(g: Gig) {
  const start = g.date.replace(/-/g, "");
  const d = new Date(`${g.date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  const end = d.toISOString().slice(0, 10).replace(/-/g, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${g.title} — Sniper Fam`,
    dates: `${start}/${end}`,
    location: g.city,
    details: g.link ?? "",
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

export default function Calendar({ gigs, ig }: { gigs: Gig[]; ig: string }) {
  // 정적 빌드라 "오늘" 기준 필터는 브라우저에서 다시 함
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayKey()), []);

  const upcoming = [...gigs]
    .filter((g) => !today || g.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (upcoming.length === 0) {
    return (
      <div className="cal__empty">
        <p>
          No dates locked in yet.
          <br />
          <i>The next one drops on IG first.</i>
        </p>
        <a href={ig} target="_blank" rel="noreferrer">
          Follow for dates ↗
        </a>
      </div>
    );
  }

  return (
    <ol className="cal__list">
      {upcoming.map((g) => {
        const [y, m, d] = g.date.split("-");
        return (
          <li key={g.date + g.title}>
            <time dateTime={g.date}>
              <b>{d}</b>
              <span>
                {MONTHS[Number(m) - 1]} {y}
              </span>
            </time>
            <div>
              <strong>{g.title}</strong>
              <span>
                {g.city}
                {g.role ? ` · ${g.role}` : ""}
              </span>
            </div>
            <div className="cal__acts">
              {g.link ? (
                <a href={g.link} target="_blank" rel="noreferrer">
                  Info ↗
                </a>
              ) : null}
              <a href={gcal(g)} target="_blank" rel="noreferrer">
                + Calendar
              </a>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
