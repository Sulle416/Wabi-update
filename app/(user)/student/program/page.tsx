"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  TableHead,
} from "@/components/ui/table";
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Link2,
  MoreHorizontal,
  RefreshCw,
  Users,
  FileText,
  Sparkles,
} from "lucide-react";

// --- Types ---
type SubjectItem = {
  id: string;
  name: string;
  description?: string;
};

type ScheduleItem = {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  subject?: SubjectItem | null;
  subjects?: SubjectItem[];
  subjectOnRooms?: {
    id: string;
    subjectId: string;
    ScheduleId: string;
    createdAt: string;
    updatedAt: string;
    subject: SubjectItem;
  }[];
};

type RoomItem = {
  id: string;
  name: string;
  zoomLink: string;
  subjects?: SubjectItem[];
  schedules?: ScheduleItem[];
  enrollment?: {
    id: string;
    role: string;
  } | null;
  members?: {
    total?: number;
    teachers?: any[];
  };
};

type Pagination = {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

const DEFAULT_PAGINATION: Pagination = {
  page: 1,
  pageSize: 10,
  totalItems: 0,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

// --- Helpers ---
function getPageItems(totalPages: number, currentPage: number) {
  if (totalPages <= 1) return [1];
  const pages: Array<number | "ellipsis-start" | "ellipsis-end"> = [1];
  if (currentPage > 3) pages.push("ellipsis-start");
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let value = start; value <= end; value += 1) {
    if (!pages.includes(value)) pages.push(value);
  }
  if (currentPage < totalPages - 2) pages.push("ellipsis-end");
  if (!pages.includes(totalPages)) pages.push(totalPages);
  return pages;
}

function toDayLabel(day: string) {
  const text = (day ?? "").toLowerCase();
  if (!text) return "-";
  return text
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(", ");
}

function extractSubjectNames(room: RoomItem) {
  const names = new Set<string>();
  (room.subjects ?? []).forEach((s) => s.name && names.add(s.name));
  (room.schedules ?? []).forEach((sch) => {
    if (sch.subject?.name) names.add(sch.subject.name);
    (sch.subjectOnRooms ?? []).forEach((sor) => sor.subject?.name && names.add(sor.subject.name));
  });
  return Array.from(names);
}

export default function ProgramPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState<RoomItem[]>([]);
  const [pagination, setPagination] = useState<Pagination>(DEFAULT_PAGINATION);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadProgramData = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/room/myroom?page=${page}&pageSize=${pageSize}&t=${Date.now()}`, {
        method: "GET",
        credentials: "include",
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload?.message ?? "Failed to load data.");
      setRooms(payload.data || []);
      setPagination(payload.pagination ?? DEFAULT_PAGINATION);
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Internal Sync Error");
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    void loadProgramData();
  }, [loadProgramData]);

  // NEW: Hard refresh function
  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    window.location.reload();
  }, []);

  const summary = useMemo(() => {
    const subjectSet = new Set<string>();
    let totalSchedules = 0;
    rooms.forEach((room) => {
      extractSubjectNames(room).forEach((name) => subjectSet.add(name));
      totalSchedules += room.schedules?.length ?? 0;
    });
    return {
      totalRooms: pagination.totalItems,
      totalSubjects: subjectSet.size,
      totalSchedules,
    };
  }, [pagination.totalItems, rooms]);

  const pageItems = getPageItems(Math.max(pagination.totalPages, 1), Math.max(pagination.page, 1));

  if (isLoading && rooms.length === 0)
    return (
      <div className="mx-auto max-w-[95%] px-4 py-20 space-y-6">
        <Skeleton className="h-12 w-64 rounded-md" />
        <Skeleton className="h-[70vh] w-full rounded-3xl mt-12" />
      </div>
    );

  return (
    <div className="notion-root min-h-screen bg-background transition-colors duration-500 overflow-x-hidden">
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      ></div>

      <div className="relative z-10 mx-auto max-w-[95%] xl:max-w-[1400px] px-4 py-8 md:py-16">
        <header className="mb-12 space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center justify-between mb-4">
            <div className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50 text-3xl shadow-sm transition-all hover:scale-110 hover:rotate-3">
              📓
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRefresh}
                disabled={isLoading}
                className="rounded-full"
              >
                <RefreshCw className={`h-5 w-5 ${isLoading ? "animate-spin" : ""}`} />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm md:text-base font-medium text-muted-foreground/60">
              <Sparkles className="h-4 w-4 text-yellow-500/80" />
              <span>Workspace</span>
              <span className="opacity-30">/</span>
              <span className="text-foreground">My Program</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">My Program</h1>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:gap-16 pt-6">
            {[
              { label: "Total Rooms", value: summary.totalRooms },
              { label: "Current Subjects", value: summary.totalSubjects },
              { label: "Active Schedules", value: summary.totalSchedules },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-row items-center justify-between md:flex-col md:items-start md:justify-start w-full md:w-auto border-b md:border-none pb-2 md:pb-0"
              >
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
                  {stat.label}
                </span>
                <span className="text-xl md:text-3xl font-semibold mt-1">{stat.value}</span>
              </div>
            ))}
          </div>
        </header>

        {errorMessage ? (
          <Alert variant="destructive" className="rounded-3xl border-none bg-red-500/10 p-6">
            <AlertTriangle className="h-5 w-5" />
            <AlertTitle className="text-lg">System Note</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        ) : (
          <div className="grid grid-cols-1 gap-12 md:gap-16">
            {rooms.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center space-y-6 border border-dashed rounded-[2rem] bg-muted/5">
                <div className="text-8xl opacity-20">📂</div>
                <p className="text-xl text-muted-foreground font-medium">No active room enrollments found.</p>
              </div>
            ) : (
              rooms.map((room) => (
                <article
                  key={room.id}
                  className="group relative flex min-h-[60vh] flex-col overflow-hidden rounded-[2.5rem] border bg-card/40 backdrop-blur-md transition-all hover:shadow-2xl hover:bg-card/60"
                >
                  <div className="p-6 md:p-12 lg:p-16">
                    <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                      <div className="flex items-center gap-4 md:gap-6">
                        <div className="rounded-2xl bg-primary/10 p-3 md:p-4 text-primary">
                          <FileText className="h-8 w-8 md:h-10 md:w-10" />
                        </div>
                        <h2 className="text-3xl font-bold md:text-5xl lg:text-6xl tracking-tight leading-tight">
                          {room.name}
                        </h2>
                      </div>
                      <div className="flex flex-col gap-3 w-full md:flex-row md:w-auto md:items-center">
                        {room.zoomLink && (
                          <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full h-12 px-6 shadow-sm hover:bg-primary hover:text-primary-foreground w-full md:w-auto"
                            asChild
                          >
                            <a href={room.zoomLink} target="_blank" rel="noreferrer">
                              <Link2 className="mr-2 h-5 w-5" /> Join Class
                            </a>
                          </Button>
                        )}
                        <Badge className="bg-foreground text-background hover:bg-foreground rounded-full px-6 py-2 text-sm font-bold w-full md:w-auto justify-center">
                          {room.enrollment?.role?.toUpperCase() || "STUDENT"}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-16 border-t pt-12 lg:grid-cols-2">
                      <section className="space-y-6">
                        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
                          <BookOpen className="h-4 w-4" /> Curriculum focus
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {extractSubjectNames(room).length > 0 ? (
                            extractSubjectNames(room).map((s) => (
                              <Badge key={s} variant="secondary" className="rounded-xl font-medium px-4 py-2 text-sm">
                                {s}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-sm text-muted-foreground italic">No subjects assigned</span>
                          )}
                        </div>
                      </section>

                      <section className="space-y-6">
                        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
                          <Users className="h-4 w-4" /> Teaching Staff
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {room.members?.teachers?.map((t) => (
                            <div
                              key={t.id}
                              className="flex items-center gap-4 p-3 rounded-2xl bg-muted/30 border border-transparent hover:border-border transition-colors"
                            >
                              <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                                {t.user?.name?.charAt(0)}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold truncate mb-1">{t.user?.name}</p>
                                <p className="text-xs text-muted-foreground truncate">{t.user?.email}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  </div>

                  <div className="flex-1 px-6 md:px-12 lg:px-16 pb-12">
                    <div className="mt-4 space-y-6">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
                        <CalendarDays className="h-4 w-4" /> Weekly Timeline
                      </div>
                      <div className="w-full rounded-[1.5rem] md:border md:bg-muted/10">
                        <Table className="w-full border-collapse">
                          <TableHeader className="hidden md:table-header-group">
                            <TableRow className="border-none hover:bg-transparent">
                              <TableHead className="w-40 font-extrabold text-foreground h-20 pl-8 text-xs uppercase tracking-[0.2em]">Day</TableHead>
                              <TableHead className="font-extrabold text-foreground h-20 text-xs uppercase tracking-[0.2em]">Timeline</TableHead>
                              <TableHead className="font-extrabold text-foreground h-20 pr-8 text-xs uppercase tracking-[0.2em]">Focus</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody className="flex flex-col gap-4 md:table-row-group">
                            {room.schedules?.map((s) => (
                              <TableRow key={s.id} className="group/row flex flex-col md:table-row border md:border-none rounded-2xl md:rounded-none bg-muted/5 md:bg-transparent p-5 md:p-0 transition-colors hover:bg-background/80">
                                <TableCell className="md:font-semibold text-lg md:text-base py-3 md:py-8 md:pl-8 border-none">
                                  <div className="flex flex-col gap-2">
                                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground md:hidden mb-1">Day</span>
                                    <span className="font-bold md:font-semibold">{toDayLabel(s.day)}</span>
                                  </div>
                                </TableCell>
                                <TableCell className="text-base py-3 md:py-8 border-none">
                                  <div className="flex flex-col gap-2">
                                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground md:hidden mb-1">Timeline</span>
                                    <div className="flex items-center gap-3">
                                      <Clock3 className="h-4 w-4 text-primary" />
                                      <span className="text-muted-foreground md:text-foreground">{s.startTime} — {s.endTime}</span>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell className="text-base py-3 md:py-8 md:pr-8 border-none">
                                  <div className="flex flex-col gap-2 items-start">
                                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground md:hidden mb-1">Focus</span>
                                    <span className="inline-flex items-center rounded-xl bg-primary/10 px-4 py-1.5 text-primary font-bold">{s.subject?.name || "General Session"}</span>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto border-t bg-muted/5 p-8 md:px-12 lg:px-16 flex justify-end">
                    <Button variant="ghost" size="lg" className="rounded-full group-hover:translate-x-2 transition-transform h-14 px-8 text-lg font-medium" asChild>
                      <Link href={`/student/program/${room.id}`}>
                        View Details <ChevronRight className="ml-3 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        <footer className="mt-32 flex flex-col items-center gap-8 border-t pt-16 pb-24">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-2xl"
              disabled={!pagination.hasPreviousPage || isLoading}
              onClick={() => {
                setPage((p) => p - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              {pageItems.map((item, i) =>
                typeof item === "number" ? (
                  <Button
                    key={i}
                    variant={item === pagination.page ? "secondary" : "ghost"}
                    className={`h-12 w-12 rounded-2xl text-base font-bold transition-all ${item === pagination.page ? "shadow-md border bg-card scale-110" : ""}`}
                    onClick={() => {
                      setPage(item);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    {item}
                  </Button>
                ) : (
                  <MoreHorizontal key={i} className="mx-2 h-5 w-5 text-muted-foreground" />
                )
              )}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-2xl"
              disabled={!pagination.hasNextPage || isLoading}
              onClick={() => {
                setPage((p) => p + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em] opacity-60">
            {Math.max(0, (pagination.page - 1) * pageSize + (rooms.length > 0 ? 1 : 0))} - {(pagination.page - 1) * pageSize + rooms.length} of {pagination.totalItems} entries
          </p>
        </footer>
      </div>

      <style jsx global>{`
        :root { --notion-font: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
        body { font-family: var(--notion-font); scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: hsl(var(--muted-foreground) / 0.15); border-radius: 20px; }
        article { animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}