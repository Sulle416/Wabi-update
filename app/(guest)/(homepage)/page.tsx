"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import {
  GraduationCap,
  Users,
  BookOpen,
  CalendarDays,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  Sparkles,
  Clock,
  Video,
  DollarSign,
  CheckCircle2,
  Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Animated counter hook                                              */
/* ------------------------------------------------------------------ */
function useCounter(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const step = end / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { count, ref };
}

/* ------------------------------------------------------------------ */
/*  Feature data                                                       */
/* ------------------------------------------------------------------ */
const features = [
  {
    icon: <CalendarDays className="size-6" />,
    title: "Session Scheduling",
    desc: "Organize tutoring sessions with smart scheduling, conflict-free timetables, and automated reminders.",
  },
  {
    icon: <BookOpen className="size-6" />,
    title: "Attendance Tracking",
    desc: "Track every session with calendar views and visual heatmaps. Never lose sight of student progress.",
  },
  {
    icon: <Video className="size-6" />,
    title: "Live Virtual Sessions",
    desc: "Launch Zoom meetings instantly for online tutoring with one-click links and automatic timers.",
  },
  {
    icon: <DollarSign className="size-6" />,
    title: "Tutor Payroll",
    desc: "Automated earnings calculated from session counts and room pricing — transparent and accurate.",
  },
  {
    icon: <BarChart3 className="size-6" />,
    title: "Progress Analytics",
    desc: "Monitor student engagement, session frequency, and tutor performance with rich visual reports.",
  },
  {
    icon: <ShieldCheck className="size-6" />,
    title: "Secure Access",
    desc: "Role-based dashboards for staff, tutors, and students with modern authentication and privacy controls.",
  },
];

const roles = [
  {
    icon: <Users className="size-8" />,
    title: "Staff Dashboard",
    desc: "Manage tutors, students, rooms, subjects, and payroll — your complete operations command center.",
    color: "from-blue-500 to-cyan-400",
    shadowColor: "shadow-blue-500/20",
    href: "/staff",
    portal: "staff",
  },
  {
    icon: <GraduationCap className="size-8" />,
    title: "Tutor Portal",
    desc: "View your schedule, manage session attendance, launch Zoom meetings, and track your earnings.",
    color: "from-violet-500 to-purple-400",
    shadowColor: "shadow-violet-500/20",
    href: "/teacher",
    portal: "teacher",
  },
  {
    icon: <BookOpen className="size-8" />,
    title: "Student Portal",
    desc: "Access your enrolled programs, check session history, and stay connected with your learning journey.",
    color: "from-amber-500 to-orange-400",
    shadowColor: "shadow-amber-500/20",
    href: "/student",
    portal: "student",
  },
];

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */
export default function Home() {
  const stat1 = useCounter(500, 2000);
  const stat2 = useCounter(50, 1800);
  const stat3 = useCounter(98, 2200);
  const stat4 = useCounter(24, 1500);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mouseGlow, setMouseGlow] = useState({ x: 0, y: 0, visible: false });
  const [clickGlow, setClickGlow] = useState({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 12);

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    const updateMouseGlow = (event: MouseEvent) => {
      setMouseGlow({ x: event.clientX, y: event.clientY, visible: true });
    };
    const hideMouseGlow = () => {
      setMouseGlow((current) => ({ ...current, visible: false }));
    };

    window.addEventListener("mousemove", updateMouseGlow);
    window.addEventListener("mouseleave", hideMouseGlow);

    return () => {
      window.removeEventListener("mousemove", updateMouseGlow);
      window.removeEventListener("mouseleave", hideMouseGlow);
    };
  }, []);

  useEffect(() => {
    let clickGlowTimeout: ReturnType<typeof setTimeout>;

    const showClickGlow = (event: MouseEvent) => {
      window.clearTimeout(clickGlowTimeout);
      setClickGlow({ x: event.clientX, y: event.clientY, active: true });

      clickGlowTimeout = window.setTimeout(() => {
        setClickGlow((current) => ({ ...current, active: false }));
      }, 650);
    };

    window.addEventListener("mousedown", showClickGlow);

    return () => {
      window.clearTimeout(clickGlowTimeout);
      window.removeEventListener("mousedown", showClickGlow);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div
        className={`pointer-events-none fixed z-0 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.16)_0%,rgba(0,0,0,0.07)_34%,transparent_68%)] blur-2xl transition-opacity duration-300 dark:hidden ${
          mouseGlow.visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ left: mouseGlow.x, top: mouseGlow.y }}
      />
      <div
        className={`pointer-events-none fixed z-0 hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.09)_34%,transparent_68%)] blur-2xl transition-opacity duration-300 dark:block ${
          mouseGlow.visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ left: mouseGlow.x, top: mouseGlow.y }}
      />
      <div
        className={`pointer-events-none fixed z-0 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.24)_0%,rgba(0,0,0,0.10)_38%,transparent_70%)] blur-2xl transition-all duration-700 ease-out dark:hidden ${
          clickGlow.active ? "scale-125 opacity-100" : "scale-75 opacity-0"
        }`}
        style={{ left: clickGlow.x, top: clickGlow.y }}
      />
      <div
        className={`pointer-events-none fixed z-0 hidden h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0.13)_38%,transparent_70%)] blur-2xl transition-all duration-700 ease-out dark:block ${
          clickGlow.active ? "scale-125 opacity-100" : "scale-75 opacity-0"
        }`}
        style={{ left: clickGlow.x, top: clickGlow.y }}
      />

      <div
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 h-28 bg-gradient-to-b from-background/85 via-background/45 to-transparent backdrop-blur-md transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 100%)",
        }}
      />

      {/* ────────── Background Decoration ────────── */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* ────────── Navbar ────────── */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/45 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/35">
        <div className="pointer-events-none absolute inset-0 bg-background/35 backdrop-blur-2xl" />
        <div className="relative max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="size-9 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Sparkles className="size-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
              WABI
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#portals" className="hover:text-foreground transition-colors">
              Portals
            </a>
            <a href="#stats" className="hover:text-foreground transition-colors">
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <Link href="/signin">Sign in</Link>
            </Button>
            <Button size="sm" asChild className="shadow-lg shadow-primary/25">
              <Link href="/signin">
                Get Started
                <ArrowRight className="ml-1.5 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* ────────── Hero ────────── */}
      <section className="relative pt-24 pb-20 md:pt-36 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Star className="size-3.5" />
            Premium Tutoring Platform
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            Tutoring Made
            <br />
            <span className="bg-gradient-to-r from-primary via-violet-500 to-amber-500 bg-clip-text text-transparent">
              Effortless
            </span>
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Schedule sessions, track attendance, manage tutor payroll, and deliver online lessons
            — all from one beautifully crafted platform built for tutoring centers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
            <Button size="lg" asChild className="px-8 shadow-xl shadow-primary/30">
              <Link href="/signin">
                Start Now
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="px-8">
              <a href="#features">Explore Features</a>
            </Button>
          </div>

          {/* Dashboard preview */}
          <div className="relative mt-20 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-700">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-1 shadow-2xl shadow-primary/10">
              <div className="rounded-xl bg-card p-6 md:p-8">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Active Students", value: "128", trend: "+8 this week", color: "text-emerald-500" },
                    { label: "Sessions Today", value: "12", trend: "3 in progress", color: "text-primary" },
                    { label: "Attendance Rate", value: "96%", trend: "+3% vs last month", color: "text-amber-500" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-muted/50 p-4 md:p-5 text-left">
                      <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-2xl md:text-3xl font-black tracking-tight">{stat.value}</p>
                      <p className={`text-xs font-semibold mt-1 ${stat.color}`}>{stat.trend}</p>
                    </div>
                  ))}
                </div>
                {/* Skeleton session rows */}
                <div className="mt-6 space-y-3">
                  {[
                    { name: "Sarah M.", subject: "Mathematics", time: "09:00 AM" },
                    { name: "Ahmed K.", subject: "Physics", time: "11:30 AM" },
                    { name: "Lina R.", subject: "English", time: "02:00 PM" },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center gap-4 py-2.5 px-1">
                      <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {row.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{row.name}</p>
                        <p className="text-xs text-muted-foreground">{row.subject}</p>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">{row.time}</span>
                      <div className="h-7 w-16 rounded-lg bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary uppercase">
                        Join
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────── Features ────────── */}
      <section id="features" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
              Features
            </p>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
              Everything Your Center Needs
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Purpose-built for tutoring centers. Every feature saves you time so you can focus on
              what matters — teaching.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <Card
                key={i}
                className="group border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ────────── Role Portals ────────── */}
      <section id="portals" className="py-24 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
              Portals
            </p>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
              One Platform, Three Experiences
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Each role gets a tailored dashboard designed for their specific needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {roles.map((role, i) => (
              <Link
                key={i}
                href={`${role.href}?portal=${role.portal}`}
                aria-disabled={!role.href}
                className={`group relative block rounded-2xl bg-card border border-border/50 p-8 hover:shadow-2xl ${role.shadowColor} transition-all duration-500 hover:-translate-y-2 overflow-hidden`}
              >
                {/* Gradient orb */}
                <div
                  className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${role.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500 blur-2xl`}
                />
                <div
                  className={`size-14 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white mb-6 shadow-lg ${role.shadowColor}`}
                >
                  {role.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{role.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{role.desc}</p>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Learn more <ArrowRight className="size-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ────────── Stats ────────── */}
      <section id="stats" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl bg-gradient-to-br from-primary/10 via-violet-500/5 to-amber-500/5 border border-primary/10 p-10 md:p-16">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
                Trusted by Tutoring Centers
              </h2>
              <p className="text-muted-foreground text-lg max-w-lg mx-auto">
                From solo tutors to multi-room centers — Wabi scales with your needs.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { ref: stat1.ref, count: stat1.count, suffix: "+", label: "Students Enrolled" },
                { ref: stat2.ref, count: stat2.count, suffix: "+", label: "Active Rooms" },
                { ref: stat3.ref, count: stat3.count, suffix: "%", label: "Uptime" },
                { ref: stat4.ref, count: stat4.count, suffix: "/7", label: "Support" },
              ].map((s, i) => (
                <div key={i} ref={s.ref} className="text-center">
                  <p className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                    {s.count}
                    {s.suffix}
                  </p>
                  <p className="text-sm text-muted-foreground font-medium mt-2">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ────────── Highlights ────────── */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
                Why Wabi?
              </p>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6">
                Built for Tutors,
                <br />
                by People Who Get It
              </h2>
              <div className="space-y-5">
                {[
                  "Instant Zoom link generation with cooldown timers for each session",
                  "Calendar-based attendance with visual heatmaps per student",
                  "Automated tutor pay from room pricing × attended sessions",
                  "Dedicated dashboards for staff, tutors, and students",
                  "Dark mode and responsive design across all devices",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-primary mt-0.5 shrink-0" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Session schedule preview */}
            <div className="rounded-2xl border border-border/50 bg-card p-6 shadow-xl shadow-primary/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Clock className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold">Today&apos;s Sessions</p>
                  <p className="text-xs text-muted-foreground">3 upcoming tutoring sessions</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { time: "09:00", subject: "Math — Grade 10", room: "Room A1", status: "Live" },
                  { time: "11:30", subject: "Physics — Grade 11", room: "Room B3", status: "Next" },
                  { time: "14:00", subject: "English — Grade 9", room: "Online", status: "Scheduled" },
                ].map((cls) => (
                  <div
                    key={cls.time}
                    className="flex items-center gap-4 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="text-xs font-mono font-bold text-muted-foreground w-12">
                      {cls.time}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{cls.subject}</p>
                      <p className="text-xs text-muted-foreground">{cls.room}</p>
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        cls.status === "Live"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : cls.status === "Next"
                          ? "bg-amber-500/10 text-amber-500"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {cls.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────── CTA ────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">
              Ready to Elevate
              <br />
              <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                Your Tutoring?
              </span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Join tutoring centers that have simplified their operations with Wabi. Get started in minutes.
            </p>
            <Button size="lg" asChild className="px-10 shadow-xl shadow-primary/30">
              <Link href="/signin">
                Get Started Now
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ────────── Footer ────────── */}
      <footer className="border-t border-border/50 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="size-4 text-primary" />
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                WABI
              </span>
            </div>

            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <a href="#features" className="hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#portals" className="hover:text-foreground transition-colors">
                Portals
              </a>
              <a href="#stats" className="hover:text-foreground transition-colors">
                About
              </a>
              <Link href="/signin" className="hover:text-foreground transition-colors">
                Sign In
              </Link>
            </div>

            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Wabi. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
