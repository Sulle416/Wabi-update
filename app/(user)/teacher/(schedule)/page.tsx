"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useScheduleStore } from "./_store/scheduleStore";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CalendarDays,
  Clock,
  Video,
  Users,
  BookOpen,
  Link as LinkIcon,
  RefreshCw,
  Sparkles,
  ChevronRight,
  LayoutGrid,
  Calendar,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

// --- UI COMPONENTS FOR STYLE ---

const AnimatedMeshBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={cn(
    "fixed inset-0 -z-10 overflow-hidden transition-colors duration-700",
    isDark ? "bg-[#030303]" : "bg-white" 
  )}>
    <div className={cn(
      "absolute inset-0 transition-opacity duration-700",
      isDark 
        ? "bg-[radial-gradient(circle_at_50%_50%,rgba(17,17,17,1),rgba(0,0,0,1))]" 
        : "bg-white"
    )} />
    <motion.div
      animate={{ scale: [1, 1.2, 1], opacity: isDark ? [0.3, 0.5, 0.3] : [0.1, 0.2, 0.1] }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="absolute -top-[10%] -left-[10%] h-[70%] w-[70%] rounded-full bg-primary/10 blur-[120px]"
    />
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150" />
  </div>
);

const SpotlightCard = ({ children, className, isDark }: { children: React.ReactNode; className?: string; isDark: boolean }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 500, damping: 50 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 50 });
  const background = useTransform(
    [springX, springY],
    ([x, y]) => isDark 
      ? `radial-gradient(600px circle at ${x}px ${y}px, rgba(255,255,255,0.06), transparent 40%)`
      : `radial-gradient(600px circle at ${x}px ${y}px, rgba(0,0,0,0.03), transparent 40%)`
  );

  return (
    <motion.div
      onMouseMove={({ currentTarget, clientX, clientY }) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
      }}
      className={cn(
        "relative group rounded-[2rem] md:rounded-[2.5rem] border transition-all duration-500", 
        isDark 
          ? "border-white/5 bg-white/[0.02] backdrop-blur-md hover:border-white/10" 
          : "border-black/5 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-black/10",
        className
      )}
    >
      <motion.div className="pointer-events-none absolute -inset-px rounded-[2rem] md:rounded-[2.5rem] opacity-0 transition duration-500 group-hover:opacity-100 z-10" style={{ background }} />
      {children}
    </motion.div>
  );
};

const NotionSubjectBlock = ({ name, description, isDark }: { name: string; description?: string; isDark: boolean }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="space-y-2">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 cursor-pointer p-1 rounded-md transition-colors",
          isDark ? "hover:bg-white/5" : "hover:bg-black/5"
        )}
      >
        <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
          <ChevronRight className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
        </motion.div>
        <BookOpen className="h-3 w-3 md:h-4 md:w-4 text-primary/70" />
        <span className={cn(
          "text-xs md:text-sm font-bold tracking-tight truncate",
          isDark ? "text-white/90" : "text-black/90"
        )}>{name}</span>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={cn(
              "overflow-hidden ml-4 md:ml-6 border-l pl-3 md:pl-4",
              isDark ? "border-white/10" : "border-black/5"
            )}
          >
            <p className="text-[10px] md:text-[11px] text-muted-foreground font-medium leading-relaxed italic">
              {description || "Active session. Curriculum resources available."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ManualZoomLinkDialog = ({ roomId, onSave, isLoading, isDark }: any) => {
  const [link, setLink] = useState("");
  const [open, setOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!link.includes("zoom.us")) return toast.error("Invalid Zoom link");
    await onSave(roomId, link);
    setOpen(false);
    setLink("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className={cn(
          "w-full gap-2 rounded-xl md:rounded-2xl h-10 md:h-12 font-black uppercase tracking-widest text-[9px] md:text-[10px] transition-all",
          isDark ? "border-white/5 bg-transparent hover:bg-white/5" : "border-black/5 bg-transparent hover:bg-black/5 text-black/60"
        )}>
          <LinkIcon className="h-3 w-3 md:h-4 md:w-4" /> Manual Link
        </Button>
      </DialogTrigger>
      <DialogContent className={cn(
        "w-[95vw] md:max-w-md rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 border-none backdrop-blur-2xl shadow-2xl",
        isDark ? "bg-black/90 text-white" : "bg-white/90 text-black"
      )}>
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase">
            Manual <span className="text-primary">Input</span>
          </DialogTitle>
          <DialogDescription className={isDark ? "text-white/50" : "text-black/50"}>
            Paste your Zoom meeting URL directly if automatic generation is unavailable.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 pt-4">
          <Input 
            placeholder="https://zoom.us/j/..." 
            value={link} 
            onChange={(e) => setLink(e.target.value)}
            className={cn(
              "rounded-xl md:rounded-2xl h-12 md:h-14 text-sm px-4",
              isDark ? "bg-white/5 border-white/10 text-white" : "bg-black/5 border-black/10 text-black"
            )}
          />
          <Button type="submit" className="w-full rounded-xl md:rounded-2xl h-12 md:h-14 font-black uppercase tracking-widest text-xs" disabled={isLoading}>
            {isLoading && <RefreshCw className="h-4 w-4 animate-spin mr-2" />} Save Link
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const ZoomLinkActions = ({ room, handleGenerateMeeting, isGenerating, isZoomConnected, saveZoomLink, isDark }: any) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    if (!room.linkCreatedAt) return;
    const calc = () => {
      const diff = Date.now() - new Date(room.linkCreatedAt!).getTime();
      return diff < 2400000 ? Math.floor((2400000 - diff) / 1000) : 0;
    };
    setTimeLeft(calc());
    const timer = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(timer);
  }, [room.linkCreatedAt]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
  const isLocked = timeLeft > 0;

  return (
    <div className="w-full relative z-20">
      {isLocked ? (
        <ButtonGroup className={cn(
          "w-full overflow-hidden rounded-xl md:rounded-2xl border shadow-xl",
          isDark ? "border-white/10" : "border-black/5"
        )}>
          <Button variant="default" className="flex-1 gap-2 h-10 md:h-12 bg-primary hover:brightness-110 transition-all font-black text-[10px] md:text-sm" asChild>
            <a href={room.zoomLink} target="_blank" rel="noopener noreferrer">
              <Video className="h-3 w-3 md:h-4 md:w-4 animate-pulse" />
              JOIN • {formatTime(timeLeft)}
            </a>
          </Button>
          <Button
            variant="secondary"
            className={cn(
              "w-10 md:w-12 px-0 h-10 md:h-12 transition-colors",
              isDark ? "bg-white/5 hover:bg-white/10 text-white" : "bg-black/5 hover:bg-black/10 text-black"
            )}
            onClick={() => handleGenerateMeeting(room.id)}
            disabled={isGenerating === room.id}
          >
            <RefreshCw className={cn("h-3 w-3 md:h-4 md:w-4", isGenerating === room.id && "animate-spin")} />
          </Button>
        </ButtonGroup>
      ) : (
        <div className="grid grid-cols-1 gap-2 md:gap-3">
          <Button
            variant="outline"
            className={cn(
              "w-full gap-2 rounded-xl md:rounded-2xl h-10 md:h-12 font-black uppercase tracking-widest text-[9px] md:text-[10px] transition-all",
              isDark 
                ? "border-white/10 bg-white/5 hover:bg-primary hover:text-primary-foreground" 
                : "border-black/10 bg-black/5 hover:bg-primary hover:text-primary-foreground text-black/70"
            )}
            onClick={() => handleGenerateMeeting(room.id)}
            disabled={isGenerating === room.id}
          >
            <RefreshCw className={cn("h-3 w-3 md:h-4 md:w-4", isGenerating === room.id && "animate-spin")} />
            {isZoomConnected ? "Update Zoom Link" : "Connect & Update"}
          </Button>
          {!isZoomConnected && (
            <ManualZoomLinkDialog 
              roomId={room.id} 
              onSave={saveZoomLink} 
              isLoading={isGenerating === room.id} 
              isDark={isDark} 
            />
          )}
        </div>
      )}
    </div>
  );
};

export default function Page() {
  const { rooms, isLoading, fetchRooms, generateZoomMeeting, isZoomConnected, checkZoomStatus, saveZoomLink } = useScheduleStore();
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      root.style.backgroundColor = 'rgb(3, 3, 3)'; 
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      root.style.backgroundColor = 'white'; 
    }
  }, [isDark]);

  useEffect(() => {
    fetchRooms();
    checkZoomStatus?.();
  }, [fetchRooms, checkZoomStatus]);

  const handleGenerateMeeting = async (id: string) => {
    setIsGenerating(id);
    try { await generateZoomMeeting(id); } 
    finally { setIsGenerating(null); }
  };

  const handleFullRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      window.location.reload();
    }, 400);
  };

  if (isLoading) return (
    <div className="p-6 md:p-8 min-h-screen">
      <Skeleton className="h-10 md:h-12 w-48 md:w-64 rounded-xl bg-muted" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-8">
        {[1, 2, 3].map(i => <Skeleton key={i} className="h-[300px] md:h-[400px] rounded-[2rem] bg-muted" />)}
      </div>
    </div>
  );

  return (
    <div className={cn(
      "relative min-h-screen overflow-x-hidden transition-colors duration-700",
      isDark ? "text-white" : "text-black"
    )}>
      <AnimatedMeshBackground isDark={isDark} />
      
      <main className="relative z-20 px-4 py-8 md:p-12 pb-24 md:pb-12 max-w-7xl mx-auto space-y-8 md:space-y-12">
        <header className="space-y-6">
          {/* NAVIGATION: UPDATED FOR MOBILE VISIBILITY */}
          <nav className={cn(
            "flex items-center justify-between py-4 z-40 relative transition-all",
            isDark ? "border-b border-white/5" : "border-b border-black/5"
          )}>
            <div className="flex items-center gap-1 md:gap-2 text-[10px] md:text-xs text-muted-foreground font-bold uppercase tracking-widest shrink-0">
              <LayoutGrid className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden xs:inline">Workspace</span>
              <ChevronRight className="h-2 w-2 md:h-3 md:w-3" />
              <span className="text-primary">Schedule</span>
            </div>
            
            <div className="flex items-center gap-2 shrink-0">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleFullRefresh}
                disabled={isRefreshing}
                className={cn(
                  "rounded-[1.1rem] gap-2 px-4 md:px-5 h-10 md:h-9 font-black uppercase text-[10px] tracking-widest transition-all shadow-sm",
                  isDark 
                    ? "bg-white/[0.04] border-white/10 hover:bg-white/10 text-white" 
                    : "bg-black/5 border-black/5 hover:bg-black/10 text-black shadow-none",
                  isRefreshing && "opacity-70 cursor-wait"
                )}
              >
                <RefreshCw className={cn("h-3 w-3", isRefreshing && "animate-spin")} />
                <span>{isRefreshing ? "Reloading..." : "Refresh"}</span>
              </Button>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setIsDark(!isDark)}
                className={cn(
                  "rounded-full gap-2 px-3 md:px-5 h-9 font-black uppercase text-[10px] tracking-widest transition-all",
                  isDark 
                    ? "bg-white/5 border-white/10 hover:bg-white/10 text-white" 
                    : "bg-black/5 border-black/5 hover:bg-black/10 text-black shadow-none"
                )}
              >
                {isDark ? (
                  <><Sun className="h-3.5 w-3.5 text-yellow-500" /> <span className="hidden sm:inline">Light</span></>
                ) : (
                  <><Moon className="h-3.5 w-3.5 text-blue-600" /> <span className="hidden sm:inline">Dark</span></>
                )}
              </Button>
            </div>
          </nav>
          
          <div className="space-y-2 md:space-y-3 pt-4">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              className="text-5xl md:text-8xl font-black tracking-tighter italic uppercase leading-[0.85] flex flex-col md:flex-row md:items-end gap-2 md:gap-4"
            >
              <div className="flex items-center gap-3 md:gap-4">
                <CalendarDays className="h-10 w-10 md:h-20 md:w-20 text-primary drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" strokeWidth={2.5} />
                <span className={isDark ? "text-white" : "text-black"}>MY</span>
              </div>
              <span className="text-outline">SCHEDULE</span>
            </motion.h1>
            <div className="flex items-center gap-3 pl-1">
              <div className={cn("h-px w-8", isDark ? "bg-white/10" : "bg-slate-300")} />
              <div
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-2 backdrop-blur-md",
                  isDark
                    ? "border-white/10 bg-white/[0.03] shadow-[0_0_30px_rgba(250,204,21,0.08)]"
                    : "border-slate-200 bg-white/80 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
                )}
              >
                <motion.span
                  animate={{
                    scale: [1, 1.08, 1],
                    opacity: [0.9, 1, 0.9],
                  }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className={cn(
                    "relative inline-flex h-6 w-6 items-center justify-center rounded-full",
                    isDark ? "bg-amber-400/10" : "bg-amber-100"
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-0 rounded-full blur-md",
                      isDark ? "bg-amber-300/50" : "bg-amber-300/70"
                    )}
                  />
                  <Sparkles className="relative h-3.5 w-3.5 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.85)]" />
                </motion.span>
                <p className={cn("text-xs md:text-sm font-medium tracking-tight", isDark ? "text-zinc-300" : "text-slate-700")}>
                  {rooms.length} lecture halls active.
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {rooms.map((room) => (
            <SpotlightCard key={room.id} isDark={isDark}>
              <Card className="h-full bg-transparent border-none flex flex-col p-5 md:p-6 shadow-none">
                <CardHeader className="p-0 mb-5 md:mb-6">
                  <div className="flex justify-between items-start">
                    <motion.div 
                      className={cn(
                        "p-2 md:p-3 rounded-xl md:rounded-2xl border transition-colors",
                        isDark ? "bg-primary/10 border-primary/20 text-primary" : "bg-primary/5 border-primary/10 text-primary"
                      )}
                    >
                      <Users className="h-5 w-5 md:h-6 md:w-6" />
                    </motion.div>
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] opacity-30">
                      ID: {room.id.substring(0, 8).toUpperCase()}
                    </span>
                  </div>
                  <CardTitle className={cn(
                    "text-2xl md:text-3xl font-black mt-4 md:mt-6 tracking-tight italic truncate",
                    isDark ? "text-white" : "text-black"
                  )}>{room.name}</CardTitle>
                </CardHeader>

                <CardContent className="p-0 flex-grow space-y-4 md:space-y-6">
                  <div className={cn(
                    "flex items-center gap-2 py-1.5 border-b mb-2 md:mb-4",
                    isDark ? "border-white/5" : "border-black/5"
                  )}>
                    <Calendar className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                    <h3 className={cn(
                      "text-[9px] md:text-[11px] font-black uppercase italic tracking-[0.2em] md:tracking-[0.3em]",
                      isDark ? "text-white/50" : "text-black/30"
                    )}>
                      Weekly <span className="text-primary/80">Schedule</span>
                    </h3>
                  </div>

                  {room.schedules?.map((schedule) => (
                    <div key={schedule.id} className={cn(
                      "p-3 md:p-4 rounded-[1.2rem] md:rounded-[1.5rem] border transition-all",
                      isDark ? "bg-white/[0.03] border-white/5" : "bg-black/[0.02] border-black/5"
                    )}>
                      <div className="flex justify-between items-center mb-3 md:mb-4">
                        <div className="flex items-center gap-1.5 px-2 md:px-3 py-1 bg-primary/20 rounded-full border border-primary/30 text-[8px] md:text-[10px] font-black text-primary uppercase tracking-tighter">
                          <Clock className="h-2.5 w-2.5 md:h-3 md:w-3" /> 
                          {schedule.startTime} — {schedule.endTime || "TBD"}
                        </div>
                        <span className={cn(
                          "text-[8px] font-black uppercase px-1.5 py-0.5 rounded border",
                          isDark ? "text-muted-foreground bg-white/5 border-white/5" : "text-black/40 bg-black/5 border-black/5"
                        )}>
                          {schedule.day}
                        </span>
                      </div>
                      
                      {schedule.subjectOnRooms?.map((sor) => (
                        <NotionSubjectBlock 
                            key={sor.id} 
                            name={sor.subject?.name || "Unassigned"} 
                            description={sor.subject?.description} 
                            isDark={isDark}
                        />
                      ))}
                    </div>
                  ))}
                </CardContent>

                <CardFooter className="p-0 mt-6 md:mt-8">
                  <ZoomLinkActions 
                    room={room} 
                    handleGenerateMeeting={handleGenerateMeeting} 
                    isGenerating={isGenerating} 
                    isZoomConnected={isZoomConnected}
                    saveZoomLink={saveZoomLink}
                    isDark={isDark}
                  />
                </CardFooter>
              </Card>
            </SpotlightCard>
          ))}
        </div>
      </main>

      <style jsx global>{`
        .text-outline {
          -webkit-text-stroke: 1.5px #3b82f6;
          color: transparent;
          filter: drop-shadow(0 0 5px rgba(59, 130, 246, 0.2));
        }
        @media (min-width: 768px) {
          .text-outline {
            -webkit-text-stroke: 2.5px #3b82f6;
          }
        }
      `}</style>
    </div>
  );
}
