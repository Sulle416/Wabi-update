"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { 
  motion, 
  AnimatePresence, 
  useMotionValue, 
  useTransform, 
  useSpring,
} from "framer-motion";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  Wallet,
  ChevronRight,
  LayoutGrid,
  Sun,
  Moon,
  RefreshCw,
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- HIGH-ANIMATION COMPONENTS ---

const AnimatedNumber = ({ value }: { value: number }) => {
  const springValue = useSpring(0, { stiffness: 40, damping: 20 });
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = Math.floor(latest).toLocaleString();
      }
    });
  }, [springValue]);

  return <span ref={displayRef}>0</span>;
};

const AnimatedMeshBackground = ({ isLight }: { isLight: boolean }) => (
  <div className={cn(
    "fixed inset-0 -z-10 overflow-hidden transition-colors duration-700",
    isLight ? "bg-[#f8f9fa]" : "bg-[#030303]"
  )}>
    <div className={cn(
      "absolute inset-0 transition-opacity duration-700",
      isLight 
        ? "bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02),rgba(0,0,0,0.04))]" 
        : "bg-[radial-gradient(circle_at_50%_50%,rgba(17,17,17,1),rgba(0,0,0,1))]"
    )} />
    <motion.div
      animate={{ 
        scale: [1, 1.2, 1.1, 1], 
        opacity: isLight ? [0.1, 0.15, 0.12, 0.1] : [0.2, 0.4, 0.3, 0.2],
        x: [0, 50, -50, 0],
        y: [0, -30, 30, 0]
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      style={{ willChange: "transform, opacity" }}
      className={cn(
        "absolute -top-[10%] -left-[10%] h-[120%] w-[120%] rounded-full blur-[120px]",
        isLight ? "bg-primary/10" : "bg-primary/10"
      )}
    />
    <div className={cn(
      "absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none",
      "bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"
    )} />
  </div>
);

const SpotlightCard = ({ children, className, isLight }: { children: React.ReactNode; className?: string; isLight: boolean }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const rotateX = useSpring(useTransform(y, [-150, 150], [7, -7]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-7, 7]), { stiffness: 200, damping: 25 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const mouseXPos = event.clientX - rect.left;
    const mouseYPos = event.clientY - rect.top;
    x.set(mouseXPos - rect.width / 2);
    y.set(mouseYPos - rect.height / 2);
    mouseX.set(mouseXPos);
    mouseY.set(mouseYPos);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    mouseX.set(-1000);
    mouseY.set(-1000);
  }

  const background = useTransform(
    [mouseX, mouseY],
    ([mx, my]) => isLight 
      ? `radial-gradient(450px circle at ${mx}px ${my}px, rgba(0,0,0,0.04), transparent 70%)`
      : `radial-gradient(450px circle at ${mx}px ${my}px, rgba(255,255,255,0.06), transparent 60%)`
  );

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", willChange: "transform" }}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={cn(
        "relative group rounded-[2.5rem] border transition-all duration-700",
        isLight 
          ? "border-black/5 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-black/10 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)]" 
          : "border-white/5 bg-white/[0.01] backdrop-blur-xl hover:border-white/20 hover:bg-white/[0.03]",
        className
      )}
    >
      <motion.div 
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-700 group-hover:opacity-100 z-10" 
        style={{ background, willChange: "background" }} 
      />
      <div style={{ transform: "translateZ(30px)" }} className="relative z-20">
        {children}
      </div>
    </motion.div>
  );
};

// --- DATA LOGIC ---

interface MonthlySalary {
  month: number;
  earned: number;
  paid: number;
  minutes: number;
  status: "PAID" | "NOT PAID";
}

export default function TeacherSalaryPage() {
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [data, setData] = useState<MonthlySalary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const containerRef = useRef(null);

  const isLight = theme === "light";

  useEffect(() => {
    const root = window.document.documentElement;
    if (isLight) {
      root.classList.remove('dark');
      root.style.backgroundColor = "#f8f9fa";
      document.body.style.backgroundColor = "#f8f9fa";
    } else {
      root.classList.add('dark');
      root.style.backgroundColor = "#030303";
      document.body.style.backgroundColor = "#030303";
    }
  }, [isLight]);

  const months = useMemo(() => [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ], []);

  const handleFullRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      window.location.reload();
    }, 300);
  };

  const fetchData = async () => {
    setIsLoading(true); 
    try {
      const res = await fetch(`/api/salary/me?year=${year}`);
      const json = await res.json();
      if (json.success) setData(json.data);
    } catch (error) {
      console.error("Failed to fetch salary data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [year]);

  const totalEarned = useMemo(() => data.reduce((acc, m) => acc + m.earned, 0), [data]);
  const totalPaid = useMemo(() => data.reduce((acc, m) => acc + m.paid, 0), [data]);
  const totalMinutes = useMemo(() => data.reduce((acc, m) => acc + m.minutes, 0), [data]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className={cn(
      "relative min-h-screen overflow-x-hidden pb-20 transition-colors duration-700",
      isLight ? "bg-[#f8f9fa] text-slate-900 selection:bg-primary/10" : "bg-[#030303] text-white selection:bg-primary/30"
    )}>
      <AnimatedMeshBackground isLight={isLight} />
      
      <main ref={containerRef} className="relative z-20 px-4 py-8 md:p-12 pb-24 md:pb-12 max-w-7xl mx-auto space-y-8 md:space-y-16">
        
        <header className="space-y-6 md:space-y-12">
          {/* TOP NAV BAR */}
          <nav
            className={cn(
              "relative z-30 flex items-center justify-between py-4 transition-all",
              isLight ? "border-b border-black/5" : "border-b border-white/5"
            )}
          >
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "flex min-w-0 items-center gap-1 md:gap-2 text-[10px] md:text-xs font-black uppercase tracking-widest shrink-0",
                isLight ? "text-slate-400" : "text-muted-foreground/50"
              )}
            >
              <LayoutGrid className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden xs:inline">Workspace</span>
              <ChevronRight className="h-2 w-2 md:h-3 md:w-3" />
              <span className="text-primary">Earnings</span>
            </motion.div>

            <div className="ml-3 flex shrink-0 items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleFullRefresh}
                disabled={isRefreshing}
                className={cn(
                  "flex h-10 md:h-9 items-center justify-center gap-2 rounded-[1.1rem] border px-4 md:px-5 font-black uppercase tracking-widest text-[10px] transition-all shadow-sm",
                  isLight
                    ? "bg-black/5 border-black/5 hover:bg-black/10 text-black shadow-none"
                    : "bg-white/[0.04] border-white/10 hover:bg-white/10 text-white",
                  isRefreshing && "cursor-wait opacity-70"
                )}
              >
                <RefreshCw className={cn("h-3 w-3", isRefreshing && "animate-spin")} />
                <span>{isRefreshing ? "Reloading..." : "Refresh"}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTheme(isLight ? "dark" : "light")}
                className={cn(
                  "flex h-9 items-center justify-center gap-2 rounded-full border px-3 md:px-5 font-black uppercase tracking-widest text-[10px] transition-all",
                  isLight
                    ? "bg-black/5 border-black/5 hover:bg-black/10 text-black shadow-none"
                    : "bg-white/5 border-white/10 hover:bg-white/10 text-white"
                )}
              >
                {isLight ? (
                  <>
                    <Moon className="h-3.5 w-3.5 text-blue-600" />
                    <span className="hidden sm:inline">Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5 text-yellow-500" />
                    <span className="hidden sm:inline">Light</span>
                  </>
                )}
              </motion.button>
            </div>
          </nav>
          
          {/* HERO SECTION */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 relative z-20">
            <div className="space-y-4 md:space-y-6">
              
              {/* SYSTEM VERIFIED BADGE (REPLACED/MOVED PER MARKINGS) */}
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] md:text-xs font-black uppercase tracking-[0.2em]"
              >
                <Sparkles className="w-3.5 h-3.5" /> System Verified {year}
              </motion.div>

              <div className="relative">
                <h1 className="flex flex-col leading-[0.8] md:leading-[0.75] font-[1000] italic uppercase tracking-[-0.04em] md:tracking-[-0.08em] relative z-10">
                  
                  {/* GHOST TEXT REVENUE (STROKE THICKNESS UPDATED PER MARKINGS) */}
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: isLight ? 0.08 : 0.12, scale: 1 }}
                    className="absolute -top-[1.2rem] md:-top-[2.5rem] -left-1 md:-left-4 text-[18vw] md:text-[15vw] pointer-events-none select-none z-0"
                    style={{ 
                      WebkitTextStroke: isLight ? '2px black' : '2px white', 
                      color: 'transparent',
                      lineHeight: '1',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    REVENUE
                  </motion.span>
                  
                  <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "text-[clamp(2.5rem,10vw,3.5rem)] md:text-[clamp(3.5rem,10vw,6rem)] z-10",
                      isLight ? "text-slate-900" : "text-white"
                    )}
                  >
                    My
                  </motion.span>
                  <motion.span 
                    initial={{ x: -30, opacity: 0 }} 
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className={cn(
                      "text-primary text-[clamp(3.2rem,14vw,5.5rem)] md:text-[clamp(4.5rem,15vw,9rem)] flex items-center gap-2 md:gap-4 z-10",
                      !isLight && "drop-shadow-[0_0_50px_rgba(var(--primary),0.4)]"
                    )}
                  >
                    Earnings
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 4 }}
                      className="hidden md:block"
                    >
                      <ArrowUpRight className="w-16 h-16 opacity-20" />
                    </motion.div>
                  </motion.span>
                </h1>
              </div>

              {/* FISCAL DATA ROW (REPLACED PER MARKINGS) */}
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.4 }} 
                className="flex items-center gap-3 pt-2 md:pt-4"
              >
                <div className={cn("h-px w-8", isLight ? "bg-slate-300" : "bg-white/10")} />
                <div
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-2 backdrop-blur-md",
                    isLight
                      ? "border-slate-200 bg-white/80 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
                      : "border-white/10 bg-white/[0.03] shadow-[0_0_30px_rgba(250,204,21,0.08)]"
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
                      isLight ? "bg-amber-100" : "bg-amber-400/10"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute inset-0 rounded-full blur-md",
                        isLight ? "bg-amber-300/70" : "bg-amber-300/50"
                      )}
                    />
                    <Sparkles className="relative h-3.5 w-3.5 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.85)]" />
                  </motion.span>
                  <p className={cn("text-xs md:text-sm font-medium tracking-tight", isLight ? "text-slate-700" : "text-zinc-300")}>
                    <span>
                    Reviewing compensation profile for{" "}
                    <span className={cn("font-black italic", isLight ? "text-slate-950" : "text-white")}>
                      FISCAL {year}
                    </span>
                    </span>
                  </p>
                </div>
              </motion.div>
            </div>

            {/* YEAR SELECTOR BOX */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className={cn(
                "flex flex-col gap-1 p-4 md:p-5 rounded-[1.5rem] md:rounded-[2rem] border backdrop-blur-xl w-full sm:w-64 transition-all z-20",
                isLight ? "bg-white border-black/5 shadow-2xl" : "bg-white/[0.03] border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"
              )}
            >
              <div className="flex justify-between items-center mb-1 md:mb-2">
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-40">Period</span>
                <Calendar className="w-3 h-3 text-primary" />
              </div>
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className={cn(
                  "w-full border-none bg-transparent font-[1000] italic text-xl md:text-2xl h-8 md:h-10 p-0 shadow-none focus:ring-0",
                  isLight ? "text-slate-900" : "text-white"
                )}>
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent className={cn(
                  "rounded-2xl md:rounded-3xl border-none backdrop-blur-3xl",
                  isLight ? "bg-white/90 shadow-2xl" : "bg-black/90 text-white"
                )}>
                  {["2024", "2025", "2026"].map((y) => (
                    <SelectItem key={y} value={y} className="font-black italic rounded-xl md:rounded-2xl m-1 text-base md:text-lg">
                      FY {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>
          </div>
        </header>

        {/* STATS SECTION */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8"
        >
          {[
            { label: "Annual Revenue", value: totalEarned, sub: "Activity growth", color: "text-primary", icon: TrendingUp, unit: "ETB" },
            { label: "Total Paid", value: totalPaid, sub: "Confirmed payouts", color: "text-emerald-500", icon: CheckCircle2, unit: "ETB" },
            { label: "Teaching Volume", value: Math.round(totalMinutes / 60), sub: "Total hours", color: "text-blue-500", icon: Clock, unit: "Hrs" }
          ].map((stat, i) => (
            <motion.div key={i} variants={itemVariants}>
              <SpotlightCard isLight={isLight}>
                <CardContent className="p-6 md:p-8 relative overflow-hidden">
                  <motion.div 
                    animate={{ y: [0, -10, 0], opacity: isLight ? [0.03, 0.06, 0.03] : [0.05, 0.08, 0.05] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 right-0 p-4 md:p-8"
                  >
                    <stat.icon className="w-16 h-16 md:w-24 md:h-24" />
                  </motion.div>
                  <p className={cn("text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-2", isLight ? "text-slate-400" : "text-muted-foreground")}>{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className={cn("text-4xl md:text-5xl font-black tracking-tighter italic", stat.color)}>
                      <AnimatedNumber value={stat.value} />
                    </h3>
                    <span className="text-[10px] md:text-xs font-black text-muted-foreground uppercase">{stat.unit}</span>
                  </div>
                  <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground/40 uppercase mt-4 italic tracking-widest">{stat.sub}</p>
                </CardContent>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

        {/* MONTHLY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className={cn("h-[250px] md:h-[300px] rounded-[1.5rem] md:rounded-[2.5rem]", isLight ? "bg-black/5" : "bg-white/5")} />
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {data.map((m, i) => (
                <motion.div
                  key={m.month}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  layout
                >
                  <SpotlightCard isLight={isLight} className={cn(m.earned === 0 && m.paid === 0 && "opacity-40 grayscale-[0.8]")}>
                    <Card className="h-full bg-transparent border-none flex flex-col p-6 md:p-8">
                      <CardHeader className={cn("p-0 mb-6 md:mb-8 border-b pb-4 md:pb-6", isLight ? "border-black/[0.08]" : "border-white/5")}>
                        <div className="flex justify-between items-center">
                          <span className={cn("text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] opacity-30", isLight ? "text-slate-900" : "text-white")}>Month {m.month.toString().padStart(2, '0')}</span>
                          {m.earned > 0 && (
                            <Badge className={cn(
                              "rounded-full text-[8px] md:text-[10px] font-black px-3 md:px-4 py-1 border-none uppercase tracking-widest",
                              m.status === "PAID" ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"
                            )}>
                              {m.status}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className={cn("text-3xl md:text-4xl font-black tracking-tight italic mt-2 md:mt-4", isLight ? "text-slate-900" : "text-white")}>{months[m.month - 1]}</CardTitle>
                      </CardHeader>
                      
                      <CardContent className="p-0 flex-grow space-y-6 md:space-y-8">
                        <div className="grid grid-cols-2 gap-4 md:gap-8">
                          <div className="space-y-1">
                            <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-muted-foreground">Activity</p>
                            <div className="flex items-baseline gap-1.5 md:gap-2">
                              <span className={cn("font-black text-xl md:text-2xl italic", isLight ? "text-slate-800" : "text-white")}>{Math.round(m.minutes)}</span>
                              <span className="text-[9px] md:text-[10px] font-black text-muted-foreground opacity-50 uppercase">Min</span>
                            </div>
                          </div>
                          <div className="space-y-1 text-right">
                            <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-muted-foreground">Revenue</p>
                            <div className="flex items-baseline gap-1.5 md:gap-2 justify-end">
                              <span className="font-black text-xl md:text-2xl italic text-primary">{Math.round(m.earned).toLocaleString()}</span>
                              <span className="text-[9px] md:text-[10px] font-black text-muted-foreground opacity-50 uppercase text-primary">ETB</span>
                            </div>
                          </div>
                        </div>

                        {m.earned > 0 && (
                          <div className={cn(
                            "p-4 md:p-5 rounded-xl md:rounded-[1.5rem] border transition-colors",
                            isLight ? "bg-slate-50 border-black/5" : "bg-white/[0.03] border-white/5"
                          )}>
                            <div className="flex justify-between items-center mb-2 md:mb-3">
                              <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                                <Wallet className="w-3 h-3" /> Payout
                              </div>
                              <span className={cn("font-black text-xs md:text-sm italic", isLight ? "text-slate-900" : "text-white")}>{m.paid.toLocaleString()} ETB</span>
                            </div>
                            <div className={cn("h-1.5 w-full rounded-full overflow-hidden", isLight ? "bg-slate-200" : "bg-white/5")}>
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${Math.min(100, (m.paid / (m.earned || 1)) * 100)}%` }}
                                transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
                                className={cn(
                                  "h-full rounded-full",
                                  m.status === "PAID" ? "bg-emerald-500 shadow-sm" : "bg-primary shadow-sm"
                                )} 
                              />
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </main>

      <style jsx global>{`
        html, body {
           background-color: ${isLight ? '#f8f9fa' : '#030303'} !important;
           transition: background-color 0.7s ease;
        }
        ::selection {
          background: ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(var(--primary), 0.3)'};
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: ${isLight ? '#f1f1f1' : '#030303'}; }
        ::-webkit-scrollbar-thumb { background: ${isLight ? '#ccc' : '#222'}; border-radius: 10px; }
      `}</style>
    </div>
  );
}
