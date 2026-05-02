"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  BookMarked,
  BarChart3,
  Activity,
  RefreshCw,
  Users,
  Award,
  Clock3,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from "lucide-react";

// --- Types ---
type SubjectItem = { id: string; name: string; description?: string; };
type ScheduleItem = {
  id: string; day: string; startTime: string; endTime: string;
  subject?: SubjectItem | null;
  subjects?: SubjectItem[];
};
type AttendanceItem = { id: string; startAt: string; };
type EnrollmentItem = { id: string; role: string; attendances: AttendanceItem[]; };
type RoomItem = {
  id: string; name: string; zoomLink: string;
  subjects?: SubjectItem[];
  schedules?: ScheduleItem[];
  enrollment?: EnrollmentItem | null;
};
type ProgramResponse = { data: RoomItem[]; message?: string; };

function extractSubjectNames(room: RoomItem) {
  const names = new Set<string>();
  (room.subjects ?? []).forEach(s => s.name && names.add(s.name));
  (room.schedules ?? []).forEach(sch => {
    if (sch.subject?.name) names.add(sch.subject.name);
  });
  return Array.from(names);
}

export default function StudentDashboardPage() {
  const [rooms, setRooms] = useState<RoomItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/room/myroom?page=1&pageSize=10`, { credentials: "include" });
      const payload: ProgramResponse = await res.json();
      if (!res.ok) throw new Error(payload.message || "Sync Failed");
      setRooms(payload.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Internal Sync Error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { void fetchData(); }, [fetchData]);

  const stats = useMemo(() => {
    const subjects = new Set<string>();
    let attendanceCount = 0;
    
    // Day-based tracking for the analytics chart (0=Sun, 1=Mon, etc)
    const dayDistribution = [0, 0, 0, 0, 0, 0, 0];

    rooms.forEach(r => {
      extractSubjectNames(r).forEach(s => subjects.add(s));
      const atts = r.enrollment?.attendances || [];
      attendanceCount += atts.length;

      atts.forEach(a => {
        const d = new Date(a.startAt).getDay();
        dayDistribution[d]++;
      });
    });

    // Calculate max for chart scaling
    const maxAtt = Math.max(...dayDistribution);
    const chartData = dayDistribution.map(count => ({
      count,
      percentage: maxAtt > 0 ? (count / maxAtt) * 100 : 0
    }));

    // Shift array so it starts with Monday (Index 1) for the UI layout
    const mondayFirstChart = [...chartData.slice(1), chartData[0]];

    return { 
      roomsCount: rooms.length, 
      subjectsCount: subjects.size, 
      attendanceCount, 
      chartData: mondayFirstChart
    };
  }, [rooms]);

  if (isLoading) return (
    <div className="w-full max-w-full px-6 md:px-16 py-12 space-y-6">
      <Skeleton className="h-12 w-64 rounded-md" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Skeleton className="h-24 rounded-md" />
        <Skeleton className="h-24 rounded-md" />
        <Skeleton className="h-24 rounded-md" />
        <Skeleton className="h-24 rounded-md" />
      </div>
      <Skeleton className="h-[60vh] w-full rounded-md" />
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-[#2383e233] overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" 
           style={{ backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`, backgroundSize: '24px 24px' }}></div>

      <div className="relative z-10 w-full max-w-full px-4 sm:px-8 md:px-16 lg:px-24 py-8 md:py-16 pb-32 md:pb-16 animate-in fade-in duration-700">
        
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-2 text-sm md:text-base font-medium text-muted-foreground/60 overflow-hidden">
            <Sparkles className="h-4 w-4 shrink-0 text-yellow-500/80" />
            <span className="whitespace-nowrap">Workspace</span>
            <span className="opacity-30">/</span>
            <span className="text-foreground whitespace-nowrap truncate">Performance Center</span>
          </div>
          <div className="flex items-center gap-1 shrink-0 ml-4">
            <ThemeToggle />
            <Button onClick={fetchData} variant="ghost" size="icon" className="h-8 w-8">
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        <header className="mb-12 space-y-4">
          <div className="flex items-center justify-center w-20 h-20 bg-muted/50 rounded-2xl text-5xl mb-6 shadow-sm border border-border/50">
            📊
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground/90">
            Performance Center
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-4xl leading-relaxed">
            Real-time synchronization with your enrolled rooms and attendance records.
          </p>
        </header>

        {error && (
          <Alert variant="destructive" className="mb-8 rounded-lg border-red-500/20 bg-red-500/5">
            <AlertTriangle className="h-4 w-4"/>
            <AlertTitle className="text-sm font-bold">System Error</AlertTitle>
            <AlertDescription className="text-xs">{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-border border border-border rounded-lg overflow-hidden mb-16 shadow-sm">
          <NotionStatItem title="Total Rooms" value={stats.subjectsCount} icon={<Activity className="w-4 h-4" />} />
          <NotionStatItem title="Current Subjects" value={stats.roomsCount} icon={<BookMarked className="w-4 h-4" />} />
          <NotionStatItem title="Active Schedules" value={stats.roomsCount > 0 ? 1 : 0} icon={<Users className="w-4 h-4" />} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-12 xl:gap-20">
          
          <div className="xl:col-span-3 space-y-16">
            <section className="space-y-8">
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" /> Weekly Attendance Distribution
                </h3>
              </div>
              
              <div className="h-80 md:h-[400px] flex items-end justify-between gap-2 pt-8 group overflow-x-auto pb-4 no-scrollbar">
                {stats.chartData.map((data, i) => (
                  <div key={i} className="flex-1 min-w-[40px] flex flex-col items-center gap-3 h-full justify-end group/bar">
                    <div className="opacity-0 group-hover/bar:opacity-100 transition-opacity text-[10px] font-bold text-[#2383e2] mb-1">
                      {data.count}
                    </div>
                    <div 
                      className="w-full max-w-[60px] bg-[#2383e2] rounded-sm transition-all duration-700 ease-out hover:opacity-80"
                      style={{ height: `${data.percentage}%`, minHeight: data.count > 0 ? '4px' : '0px' }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest px-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => <span key={day}>{day}</span>)}
              </div>
            </section>

            <section className="space-y-6 pb-12">
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground border-b pb-2 flex items-center gap-2">
                <Users className="w-4 h-4" /> Current Rooms
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rooms.length > 0 ? rooms.map(room => (
                  <Link key={room.id} href={`/student/program/${room.id}`} className="group flex items-center justify-between p-4 rounded-xl hover:bg-accent transition-colors border border-border shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">🏢</div>
                      <div>
                        <p className="font-bold text-lg group-hover:text-[#2383e2] transition-colors">{room.name}</p>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">
                          {room.enrollment?.role || "Student"} • {room.enrollment?.attendances?.length || 0} Records
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                )) : (
                  <div className="col-span-full py-12 text-center border border-dashed rounded-xl text-muted-foreground">
                    No active rooms found in your account.
                  </div>
                )}
              </div>
            </section>
          </div>

          <div className="xl:col-span-1 space-y-16">
            <section className="space-y-8">
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground border-b pb-2 flex items-center gap-2">
                <Clock3 className="w-4 h-4" /> Recent Timeline
              </h3>
              <div className="space-y-6">
                {rooms.flatMap(r => r.enrollment?.attendances || [])
                  .sort((a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime())
                  .slice(0, 10)
                  .map((att, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold leading-none tracking-tight">System Check-in</p>
                      <p className="text-[11px] text-muted-foreground font-medium">
                        {new Date(att.startAt).toLocaleDateString(undefined, { 
                          month: 'short', 
                          day: 'numeric', 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                {stats.attendanceCount === 0 && (
                  <p className="text-xs italic text-muted-foreground py-4">No verified history available.</p>
                )}
              </div>
            </section>

            <section className="p-8 rounded-2xl bg-accent/30 border border-border space-y-5">
              <div className="text-2xl">⚡</div>
              <h4 className="text-sm font-bold uppercase tracking-tight">Data Integrity</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This dashboard displays data fetched directly from your student profile. Attendance is calculated based on verified check-ins within your enrolled rooms.
              </p>
            </section>
          </div>
        </div>
      </div>

      <style jsx global>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: rgba(55, 53, 47, 0.15); border-radius: 20px; }
      `}</style>
    </div>
  );
}

function NotionStatItem({ title, value, icon }: { title: string, value: string | number, icon: React.ReactNode }) {
  return (
    <div className="bg-background p-8 space-y-4 hover:bg-accent/50 transition-colors cursor-default">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-[11px] font-bold uppercase tracking-[0.1em]">{title}</span>
      </div>
      <p className="text-4xl font-bold tracking-tighter">{value}</p>
    </div>
  );
}
