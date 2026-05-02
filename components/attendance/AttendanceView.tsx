"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  AlertTriangle, 
  Clock3, 
  RefreshCw, 
  Calendar as CalendarIcon, 
  List, 
  Sparkles,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { cn } from "@/lib/utils";

/** * TYPES */
type UserOnRoom = {
  id: string;
  userId: string;
  roomId: string;
  role: string;
  user: { id: string; name: string; email: string };
  room: { id: string; name: string };
};

type AttendanceItem = {
  id: string;
  startAt: string;
  duration?: number;
  createdAt: string;
  updatedAt: string;
};

type AttendanceResponse = {
  success: boolean;
  data?: { userOnRoom: UserOnRoom; attendances: AttendanceItem[] };
  message?: string;
};

/** * HELPER FUNCTIONS */
function startOfDay(value: Date) {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
}

function toDayKey(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDateLabel(value: Date) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "full" }).format(value);
}

function formatTime(value?: string | null) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", { timeStyle: "short" }).format(date);
}

export default function AttendanceView({
  roomId,
  userId,
}: {
  roomId: string;
  userId?: string;
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [data, setData] = useState<{
    userOnRoom: UserOnRoom;
    attendances: AttendanceItem[];
  } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [calendarMonth, setCalendarMonth] = useState<Date>(new Date());

  const today = startOfDay(new Date());

  const attendanceDayKeys = useMemo(() => {
    const keys = new Set<string>();
    if (!data) return keys;
    for (const r of data.attendances) {
      const d = startOfDay(new Date(r.startAt));
      if (!Number.isNaN(d.getTime())) {
        keys.add(toDayKey(d));
      }
    }
    return keys;
  }, [data]);

  const selectedDayRecords = useMemo(() => {
    if (!selectedDate || !data) return [];
    const key = toDayKey(startOfDay(selectedDate));
    return data.attendances.filter(
      (r) => toDayKey(startOfDay(new Date(r.startAt))) === key,
    );
  }, [data, selectedDate]);

  const monthRecords = useMemo(() => {
    if (!calendarMonth || !data) return [];
    const month = calendarMonth.getMonth();
    const year = calendarMonth.getFullYear();

    const filtered = data.attendances.filter((r) => {
      const d = new Date(r.startAt);
      return d.getMonth() === month && d.getFullYear() === year;
    });

    const groups: Record<string, AttendanceItem[]> = {};
    filtered.forEach((r) => {
      const key = toDayKey(startOfDay(new Date(r.startAt)));
      if (!groups[key]) groups[key] = [];
      groups[key].push(r);
    });

    return Object.entries(groups)
      .map(([dateKey, records]) => ({
        date: new Date(dateKey),
        dateKey,
        records: records.sort(
          (a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime(),
        ),
      }))
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [data, calendarMonth]);

  const loadAttendance = useCallback(async () => {
    if (!roomId) return;
    setIsLoading(true);
    setErrorMessage("");
    try {
      const url = userId
        ? `/api/attendance/room/${roomId}/user/${userId}`
        : `/api/attendance/myroom/${roomId}`;

      // Added cache: "no-store" to ensure we get the latest data from the server
      const res = await fetch(url, { cache: "no-store" });
      const json: AttendanceResponse = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.message || "Request failed");
      }
      setData(json.data ?? null);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to load attendance");
    } finally {
      setIsLoading(false);
    }
  }, [roomId, userId]);

  useEffect(() => {
    void loadAttendance();
  }, [loadAttendance]);

  // Updated handleRefresh to trigger a full site reload
  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    window.location.reload();
  }, []);

  if (isLoading && !data) {
    return (
      <div className="mx-auto max-w-[95%] px-4 py-20 space-y-6">
        <Skeleton className="h-12 w-64 rounded-md" />
        <Skeleton className="h-[70vh] w-full rounded-3xl mt-12" />
      </div>
    );
  }

  const displayName = userId
    ? `${data?.userOnRoom?.user?.name || "User"}'s Attendance`
    : "My Attendance";

  return (
    <div className="notion-root min-h-screen bg-background transition-colors duration-500 overflow-x-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" 
           style={{ backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`, backgroundSize: '24px 24px' }}></div>

      <div className="relative z-10 mx-auto max-w-[95%] xl:max-w-[1400px] px-4 py-8 md:py-12">
        
        {/* Navigation & Controls Row */}
        <div className="flex items-center justify-end mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="flex items-center gap-2">
             <ThemeToggle />
             <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleRefresh} 
              disabled={isLoading} 
              className="rounded-full h-9 w-9"
             >
               <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
             </Button>
           </div>
        </div>

        {/* Header Content Section */}
        <header className="mb-12 space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm md:text-base font-medium text-muted-foreground">
              <Sparkles className="h-4 w-4 text-yellow-500" />
              <span>Workspace</span>
              <span className="opacity-40">/</span>
              <span>{data?.userOnRoom?.room?.name || "Room 101"}</span>
              <span className="opacity-40">/</span>
              <span className="text-foreground font-semibold">Attendance</span>
            </div>
            
            <div className="group flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-2xl bg-muted/50 text-3xl md:text-4xl shadow-sm transition-all hover:scale-110 hover:rotate-3">
              📅
            </div>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">{displayName}</h1>
        </header>

        {errorMessage ? (
          <Alert variant="destructive" className="rounded-3xl border-none bg-red-500/10 p-6">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle className="text-lg">System Note</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        ) : (
          <article className="group relative flex min-h-[60vh] flex-col overflow-hidden rounded-[2.5rem] border bg-card/40 backdrop-blur-md transition-all hover:shadow-2xl hover:bg-card/60">
            <div className="p-6 md:p-12 lg:p-16">
              <div className="grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
                
                {/* Left Side: Calendar */}
                <section className="min-w-0 lg:col-span-5 space-y-8">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-bold">
                    <CalendarIcon className="h-4 w-4" /> Calendar Overview
                  </div>
                  <div className="max-w-full overflow-hidden rounded-[2rem] border bg-muted/10 p-3 sm:p-4">
                    <Calendar
                      mode="single"
                      month={calendarMonth}
                      onMonthChange={setCalendarMonth as any}
                      selected={selectedDate}
                      onSelect={setSelectedDate as any}
                      modifiers={{
                        attended: (date: Date) => {
                          const day = startOfDay(date);
                          return day <= today && attendanceDayKeys.has(toDayKey(day));
                        }
                      }}
                      modifiersClassNames={{
                        attended: "bg-primary/20 text-primary font-bold rounded-xl border border-primary/20"
                      }}
                      className="w-full [--cell-size:2.15rem] sm:[--cell-size:2.6rem] md:[--cell-size:3rem]"
                      classNames={{
                        root: "w-full",
                        month: "w-full",
                        table: "w-full table-fixed",
                        weekdays: "grid grid-cols-7",
                        week: "grid grid-cols-7 mt-2",
                      }}
                    />
                  </div>
                </section>

                {/* Right Side: Timeline */}
                <section className="min-w-0 lg:col-span-7 space-y-8">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-bold">
                    <List className="h-4 w-4" /> Activity • {calendarMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </div>
                  
                  <div className="space-y-8 relative">
                    <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-border" />

                    {monthRecords.length > 0 ? (
                      monthRecords.map((group) => (
                        <div key={group.dateKey} className="relative pl-8 animate-in fade-in slide-in-from-left-2 duration-500">
                          <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-background border-2 border-primary" />
                          
                          <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">
                            {formatDateLabel(group.date)}
                          </h4>
                          
                          <div className="grid gap-3">
                            {group.records.map((record) => (
                              <div
                                key={record.id}
                                className="flex items-center justify-between rounded-2xl border bg-muted/20 p-5 hover:bg-muted/40 transition-all group/item"
                              >
                                <div className="flex items-center gap-4">
                                  <div className="rounded-full bg-primary/10 p-2.5 text-primary">
                                    <Clock3 className="h-5 w-5" />
                                  </div>
                                  <div>
                                    <p className="text-base font-bold leading-none mb-1">
                                      {formatTime(record.startAt)}
                                    </p>
                                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Session Start</p>
                                  </div>
                                </div>
                                <Badge
                                  variant="secondary"
                                  className={cn(
                                    "rounded-xl px-4 py-1.5 font-bold text-xs transition-colors",
                                    record.id === selectedDayRecords[0]?.id 
                                      ? "bg-primary text-primary-foreground" 
                                      : "bg-muted-foreground/10 text-muted-foreground"
                                  )}
                                >
                                  {record.duration ? `${record.duration}m` : "Active"}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 border border-dashed rounded-[2rem] bg-muted/5">
                        <CalendarIcon className="h-10 w-10 opacity-20" />
                        <p className="text-muted-foreground font-medium">No activity recorded for this period.</p>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </div>

            <div className="mt-auto border-t bg-muted/5 p-8 md:px-12 lg:px-16 flex justify-end">
              <Button variant="ghost" size="lg" onClick={() => window.history.back()} className="rounded-full hover:translate-x-[-8px] transition-transform h-14 px-8 text-lg font-medium">
                <ChevronRight className="mr-3 h-5 w-5 rotate-180" /> Back to Classroom
              </Button>
            </div>
          </article>
        )}
      </div>

      <style jsx global>{`
        :root {
          --notion-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
        }
        body { 
          font-family: var(--notion-font); 
          scroll-behavior: smooth; 
          -webkit-font-smoothing: antialiased;
        }
        
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { 
          background: hsl(var(--muted-foreground) / 0.15); 
          border-radius: 20px; 
        }
        ::-webkit-scrollbar-thumb:hover { background: hsl(var(--muted-foreground) / 0.3); }

        article { 
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          article { border-radius: 1.5rem; min-height: auto; }
          .notion-root { padding-bottom: 2rem; }
        }
      `}</style>
    </div>
  );
}