"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import {
  calendarYear,
  formatDates,
  months,
  scheduledEvents,
} from "@/lib/events-calendar";
import { Button, Eyebrow, TextLink } from "./ui";

const events = scheduledEvents();

export function HomeUpcomingEvent() {
  const [today, setToday] = useState("");

  useEffect(() => {
    const updateDate = () => {
      setToday(
        new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(
          new Date(),
        ),
      );
    };
    updateDate();
    const timer = window.setInterval(updateDate, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const next = events.find((event) =>
    event.dates.some((date) => date >= today),
  );
  const dates = next?.dates.filter((date) => date >= today) ?? [];

  return (
    <section
      className="home-next-event"
      aria-labelledby="home-next-event-title"
    >
      <div className="container">
        <div className={`home-next-event-card${next ? "" : " is-empty"}`}>
          {next && (
            <div className="home-next-event-date" aria-hidden="true">
              <span>{months[next.month - 1].slice(0, 3)}</span>
              <strong>{Number(dates[0].slice(8))}</strong>
              <span>{calendarYear}</span>
            </div>
          )}
          <div className="home-next-event-copy">
            <Eyebrow>Next at CCDI</Eyebrow>
            <h2 id="home-next-event-title">
              {next
                ? next.programme.name
                : "New programme dates are on the way."}
            </h2>
            {next && (
              <>
                <p className="home-next-event-when">
                  <CalendarDays size={18} aria-hidden="true" />
                  <time dateTime={dates[0]}>
                    {formatDates(dates)} {calendarYear}
                  </time>
                </p>
                <p>{next.programme.detail}</p>
              </>
            )}
          </div>
          <div className="home-next-event-actions">
            <Button
              href={
                next
                  ? `/contact/?interest=${encodeURIComponent(next.programme.short)}`
                  : "/contact/?interest=Upcoming%20programmes"
              }
              variant="gold"
            >
              {next ? "Ask about taking part" : "Ask about new dates"}
            </Button>
            <TextLink href="/events/">View upcoming events</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
