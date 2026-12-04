"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, ChevronDown, ChevronUp } from "lucide-react";
import {
  calendarYear,
  formatDates,
  scheduledEvents,
} from "@/lib/events-calendar";
import { Button, TextLink } from "./ui";

const events = scheduledEvents();

export function HomeUpcomingEvent() {
  const [today, setToday] = useState("");
  const [collapsed, setCollapsed] = useState(false);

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

  // Keep the fixed card outside page reveal transforms and the smooth-scroll root.
  if (!today) return null;

  return createPortal(
    <aside
      className={`home-next-event-card is-attention${collapsed ? " is-collapsed" : ""}`}
      aria-label="Upcoming event at CCDI"
    >
      <div className="home-event-light" aria-hidden="true">
        <span />
      </div>
      <button
        type="button"
        className="home-event-toggle"
        aria-expanded={!collapsed}
        aria-controls="home-next-event-panel"
        aria-label={
          collapsed ? "Expand upcoming event" : "Collapse upcoming event"
        }
        onClick={() => setCollapsed((value) => !value)}
      >
        <span className="home-event-indicator" aria-hidden="true" />
        <span className="home-event-toggle-copy">
          <strong>Next at CCDI</strong>
          {collapsed && (
            <small>
              {next
                ? `${formatDates(dates)} ${calendarYear}`
                : "Upcoming programmes"}
            </small>
          )}
        </span>
        {collapsed ? (
          <ChevronUp size={18} aria-hidden="true" />
        ) : (
          <ChevronDown size={18} aria-hidden="true" />
        )}
      </button>
      <div
        id="home-next-event-panel"
        className="home-event-panel"
        hidden={collapsed}
      >
        <h2>
          {next ? next.programme.name : "New programme dates are on the way."}
        </h2>
        {next && (
          <>
            <p className="home-next-event-when">
              <CalendarDays size={17} aria-hidden="true" />
              <time dateTime={dates[0]}>
                {formatDates(dates)} {calendarYear}
              </time>
            </p>
            <p className="home-event-detail">{next.programme.detail}</p>
          </>
        )}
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
    </aside>,
    document.body,
  );
}
