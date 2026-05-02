"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

type Props = {
  month: Date;
  onMonthChange: (value: Date) => void;
  selected?: Date;
  onSelect?: (value?: Date) => void;
  isAttended?: (value: Date) => boolean;
  className?: string;
};

function startOfDay(value: Date) {
  const d = new Date(value);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addMonths(value: Date, diff: number) {
  const d = new Date(value);
  d.setMonth(d.getMonth() + diff);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

function toDayKey(value: Date) {
  const y = value.getFullYear();
  const m = String(value.getMonth() + 1).padStart(2, "0");
  const d = String(value.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getMonthMatrix(value: Date) {
  const firstOfMonth = new Date(value.getFullYear(), value.getMonth(), 1);
  const firstDay = firstOfMonth.getDay();
  const mondayIndex = (firstDay + 6) % 7;
  const start = new Date(firstOfMonth);
  start.setDate(firstOfMonth.getDate() - mondayIndex);
  const cells: { date: Date; inMonth: boolean }[] = [];
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    cells.push({
      date: d,
      inMonth: d.getMonth() === value.getMonth(),
    });
  }
  return cells;
}

export function AttendanceCalendar({
  month,
  onMonthChange,
  selected,
  onSelect,
  isAttended,
  className,
}: Props) {
  const cells = useMemo(() => getMonthMatrix(month), [month]);
  const weeks = useMemo(
    () => Array.from({ length: 6 }, (_, i) => cells.slice(i * 7, i * 7 + 7)),
    [cells],
  );

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = startOfDay(new Date());
  const selectedKey = selected ? toDayKey(startOfDay(selected)) : null;
  const highlightIndex =
    selected != null ? ((selected.getDay() + 6) % 7) : null;

  return (
    <div
      className={cn(
        "select-none p-3",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <Button
          variant="outline"
          size="icon"
          className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          onClick={() => onMonthChange(addMonths(month, -1))}
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="text-sm font-medium">
          {new Intl.DateTimeFormat("en-US", {
            month: "long",
            year: "numeric",
          }).format(month)}
        </div>
        <Button
          variant="outline"
          size="icon"
          className="h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          onClick={() => onMonthChange(addMonths(month, 1))}
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center pb-2">
        {weekdays.map((w) => (
          <div
            key={w}
            className="text-muted-foreground text-[0.8rem] font-medium"
          >
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-x-2 gap-y-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="contents">
            {week.map(({ date, inMonth }) => {
              const key = toDayKey(startOfDay(date));
              const isSelected = selectedKey === key;
              const future = startOfDay(date) > today;
              const attended = !future && (isAttended?.(date) ?? false);
              return (
                <button
                  key={key}
                  onClick={() => onSelect?.(date)}
                  className={cn(
                    "relative h-9 w-9 mx-auto rounded-md text-sm transition-colors flex items-center justify-center p-0 font-normal",
                    inMonth ? "text-foreground" : "text-muted-foreground opacity-50",
                    isSelected
                      ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <span className="pointer-events-none">{date.getDate()}</span>
                  {attended ? (
                    <span 
                      className={cn(
                        "pointer-events-none absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full",
                        isSelected ? "bg-primary-foreground" : "bg-primary"
                      )} 
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground px-2">
        <span className="h-2 w-2 rounded-full bg-primary" />
        Attended
      </div>
    </div>
  );
}

export default AttendanceCalendar;
