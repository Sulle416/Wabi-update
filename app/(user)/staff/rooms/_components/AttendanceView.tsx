"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AttendanceCalendar from "@/components/ui/attendance-calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Clock3, Loader2, RefreshCw } from "lucide-react";

type UserOnRoom = {
  id: string;
  userId: string;
  roomId: string;
  role: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  room: {
    id: string;
    name: string;
  };
};

type AttendanceItem = {
  id: string;
  startAt: string;
  createdAt: string;
  updatedAt: string;
};

type AttendanceResponse = {
  success: boolean;
  data?: {
    userOnRoom: UserOnRoom;
    attendances: AttendanceItem[];
  };
  message?: string;
};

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
  userId: string;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [data, setData] = useState<{
    userOnRoom: UserOnRoom;
    attendances: AttendanceItem[];
  } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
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

  const loadAttendance = useCallback(async () => {
    if (!roomId || !userId) return;
    setIsLoading(true);
    setErrorMessage("");
    try {
      const res = await fetch(`/api/attendance/room/${roomId}/user/${userId}`);
      const json: AttendanceResponse = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json?.message || "Request failed");
      }
      setData(json.data ?? null);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to load attendance";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }, [roomId, userId]);

  useEffect(() => {
    void loadAttendance();
  }, [loadAttendance]);

  if (isLoading && !data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-[430px] w-full" />
        <Skeleton className="h-[200px] w-full" />
      </div>
    );
  }

  if (errorMessage) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{errorMessage}</AlertDescription>
      </Alert>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            {data.userOnRoom.user.name}&apos;s Attendance
          </h2>
          <p className="text-muted-foreground">
            Detailed records for Room:{" "}
            <span className="font-medium text-foreground">
              {data.userOnRoom.room.name}
            </span>
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => void loadAttendance()}
          disabled={isLoading}
          className="shadow-sm"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="mr-2 h-4 w-4" />
          )}
          Refresh Data
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-hidden border-none shadow-lg">
          <CardContent className="p-0">
            <AttendanceCalendar
              month={calendarMonth}
              onMonthChange={setCalendarMonth}
              selected={selectedDate}
              onSelect={setSelectedDate}
              isAttended={(date) => {
                const day = startOfDay(date);
                if (day > today) return false;
                return attendanceDayKeys.has(toDayKey(day));
              }}
              className="rounded-none sm:p-8"
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col shadow-md">
          <CardHeader className="border-b bg-muted/30">
            <CardTitle className="text-lg">
              {selectedDate ? formatDateLabel(selectedDate) : "Select a date"}
            </CardTitle>
            <CardDescription>Daily activity summary</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4 pt-6">
            {selectedDayRecords.length > 0 ? (
              <div className="space-y-3">
                {selectedDayRecords.map((record) => {
                  return (
                    <div
                      key={record.id}
                      className="group relative flex items-center justify-between gap-4 rounded-xl border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Clock3 className="h-5 w-5" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-semibold tracking-tight">
                            {formatTime(record.startAt)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Attended
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                      >
                        Completed Session
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 rounded-full bg-muted p-4">
                  <Clock3 className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-sm font-medium">No records found</h3>
                <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                  There are no attendance logs for this user on this specific
                  day.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
