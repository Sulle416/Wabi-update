"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";
import Link from "next/link";

interface AttendanceItem {
  roomName: string;
  roomPrice: number;
}

interface TeacherPayroll {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  attendances: AttendanceItem[];
  calculatedSalary: number;
  paidSalary: number;
  balance: number;
}

interface RoomBreakdown {
  name: string;
  count: number;
  price: number;
}

interface PayrollTableProps {
  allTeachers: TeacherPayroll[];
  isLoading: boolean;
  month: string;
  year: string;
  months: string[];
}

function getRoomBreakdown(attendances: AttendanceItem[]) {
  return Object.values(
    attendances.reduce<Record<string, RoomBreakdown>>((acc, curr) => {
      const key = curr.roomName;
      if (!acc[key])
        acc[key] = {
          name: key,
          count: 0,
          price: curr.roomPrice,
        };
      acc[key].count += 1;
      return acc;
    }, {}),
  );
}

export function PayrollTable({
  allTeachers,
  isLoading,
  month,
  year,
  months,
}: PayrollTableProps) {
  if (isLoading) {
    return <div className="h-40 flex items-center justify-center text-sm font-medium animate-pulse">Loading payroll records...</div>;
  }

  if (allTeachers.length === 0) {
    return (
      <div className="h-60 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center gap-4 bg-muted/5">
        <div className="p-4 bg-muted/20 rounded-full">
          <Info className="w-8 h-8 text-muted-foreground opacity-30" />
        </div>
        <p className="text-sm font-medium text-muted-foreground capitalize">
          No teaching activity found for {months[parseInt(month) - 1]} {year}.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card">
      <div className="space-y-3 p-3 sm:hidden">
        {allTeachers.map((teacher) => (
          <div
            key={teacher.id}
            className="rounded-xl border bg-background/60 p-4 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <Avatar className="h-10 w-10 border-2 border-background shadow-sm ring-1 ring-primary/5">
                <AvatarImage src={teacher.image || ""} />
                <AvatarFallback className="bg-primary/5 text-primary text-xs">
                  {teacher.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-bold leading-tight text-foreground/90">
                  {teacher.name}
                </p>
                <p className="mt-1 break-all text-[10px] font-semibold uppercase tracking-tight text-muted-foreground">
                  {teacher.email}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">
                  Sessions
                </span>
                <Dialog>
                  <DialogTrigger asChild>
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-primary/10 hover:text-primary hover:border-primary/20 font-black text-[10px] px-2.5 h-6 transition-all active:scale-[0.9] border-dashed"
                    >
                      {teacher.attendances.length} SESSIONS
                      <Info className="w-2.5 h-2.5 ml-1.5 opacity-60" />
                    </Badge>
                  </DialogTrigger>
                  <DialogContent className="max-w-md border-none shadow-2xl p-6 rounded-3xl">
                    <DialogHeader className="pb-4">
                      <DialogTitle className="text-xl font-black">Audit breakdown</DialogTitle>
                      <DialogDescription className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        {teacher.name} â€¢ {months[parseInt(month) - 1]} {year}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-3 pt-2">
                      {getRoomBreakdown(teacher.attendances).map((room, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center text-sm p-4 bg-muted/10 rounded-2xl border border-dashed hover:border-primary/30 transition-all group"
                        >
                          <div className="space-y-0.5">
                            <p className="font-black text-xs uppercase tracking-tight">{room.name}</p>
                            <p className="text-[10px] text-muted-foreground font-bold">
                              {room.count} sessions Ã—{" "}
                              {room.price.toLocaleString()} ETB
                            </p>
                          </div>
                          <p className="font-black text-sm text-primary">
                            {(room.count * room.price).toLocaleString()}
                          </p>
                        </div>
                      ))}
                      <div className="flex justify-between items-center pt-6 px-4 border-t border-dashed mt-4">
                        <span className="text-xs font-black uppercase text-muted-foreground">Monthly Total</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-black">{teacher.calculatedSalary.toLocaleString()}</span>
                          <span className="text-[11px] font-bold text-muted-foreground">ETB</span>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-primary/5 px-3 py-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-primary">
                  Gross Earned
                </span>
                <span className="text-sm font-black tabular-nums">
                  {teacher.calculatedSalary.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-emerald-50/20 px-3 py-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600">
                  Validated Paid
                </span>
                <span className="text-sm font-black text-emerald-600 tabular-nums">
                  {teacher.paidSalary.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-orange-50/20 px-3 py-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-orange-600">
                  Net Balance
                </span>
                <Badge
                  variant="outline"
                  className={
                    teacher.balance > 0
                      ? "text-orange-600 bg-white font-black text-[11px] px-3 shadow-sm border-orange-200"
                      : "text-muted-foreground opacity-50 font-black text-[10px] bg-white border-dashed"
                  }
                >
                  {teacher.balance.toLocaleString()}
                </Badge>
              </div>

              <Link
                href={`/staff/salary/record?userId=${teacher.id}&month=${month}&year=${year}&amount=${teacher.balance}`}
              >
                <Button
                  size="sm"
                  className="h-9 w-full px-5 text-[11px] font-black uppercase tracking-tighter shadow-md hover:shadow-primary/20 active:scale-[0.95] transition-all bg-primary/95"
                  disabled={teacher.balance <= 0}
                >
                  Authorize Payout
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden sm:block">
      <Table>
        <TableHeader className="bg-muted/30">
          <TableRow>
            <TableHead className="font-black text-[10px] uppercase tracking-wider py-4 pl-6">
              Educator
            </TableHead>
            <TableHead className="text-center font-black text-[10px] uppercase tracking-wider py-4">
              Sessions
            </TableHead>
            <TableHead className="text-center font-black text-[10px] uppercase tracking-wider py-4 text-primary bg-primary/5">
              Gross Earned
            </TableHead>
            <TableHead className="text-center font-black text-[10px] uppercase tracking-wider py-4 text-emerald-600 bg-emerald-50/20">
              Validated Paid
            </TableHead>
            <TableHead className="text-center font-black text-[10px] uppercase tracking-wider py-4 text-orange-600 bg-orange-50/20">
              Net Balance
            </TableHead>
            <TableHead className="text-right font-black text-[10px] uppercase tracking-wider py-4 pr-6">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allTeachers.map((teacher) => (
            <TableRow key={teacher.id} className="group hover:bg-muted/30 transition-colors">
              <TableCell className="pl-6 py-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 border-2 border-background shadow-sm ring-1 ring-primary/5">
                    <AvatarImage src={teacher.image || ""} />
                    <AvatarFallback className="bg-primary/5 text-primary text-xs">
                      {teacher.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-sm leading-tight text-foreground/90 group-hover:text-primary transition-colors">
                      {teacher.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-tight">
                      {teacher.email}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <Dialog>
                  <DialogTrigger asChild>
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-primary/10 hover:text-primary hover:border-primary/20 font-black text-[10px] px-2.5 h-6 transition-all active:scale-[0.9] border-dashed"
                    >
                      {teacher.attendances.length} SESSIONS
                      <Info className="w-2.5 h-2.5 ml-1.5 opacity-60" />
                    </Badge>
                  </DialogTrigger>
                  <DialogContent className="max-w-md border-none shadow-2xl p-6 rounded-3xl">
                    <DialogHeader className="pb-4">
                      <DialogTitle className="text-xl font-black">Audit breakdown</DialogTitle>
                      <DialogDescription className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        {teacher.name} • {months[parseInt(month) - 1]} {year}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-3 pt-2">
                        {getRoomBreakdown(teacher.attendances).map((room, idx) => (
                          <div
                            key={idx}
                            className="flex justify-between items-center text-sm p-4 bg-muted/10 rounded-2xl border border-dashed hover:border-primary/30 transition-all group"
                          >
                            <div className="space-y-0.5">
                              <p className="font-black text-xs uppercase tracking-tight">{room.name}</p>
                              <p className="text-[10px] text-muted-foreground font-bold">
                                {room.count} sessions ×{" "}
                                {room.price.toLocaleString()} ETB
                              </p>
                            </div>
                            <p className="font-black text-sm text-primary">
                              {(room.count * room.price).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      <div className="flex justify-between items-center pt-6 px-4 border-t border-dashed mt-4">
                        <span className="text-xs font-black uppercase text-muted-foreground">Monthly Total</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-black">{teacher.calculatedSalary.toLocaleString()}</span>
                          <span className="text-[11px] font-bold text-muted-foreground">ETB</span>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </TableCell>
              <TableCell className="text-center font-black text-sm bg-primary/5 py-4 tabular-nums">
                {teacher.calculatedSalary.toLocaleString()}
              </TableCell>
              <TableCell className="text-center font-black text-sm text-emerald-600 bg-emerald-50/20 py-4 tabular-nums">
                {teacher.paidSalary.toLocaleString()}
              </TableCell>
              <TableCell className="text-center py-4 bg-orange-50/20">
                <Badge
                  variant="outline"
                  className={
                    teacher.balance > 0
                      ? "text-orange-600 bg-white font-black text-[11px] px-3 shadow-sm border-orange-200"
                      : "text-muted-foreground opacity-50 font-black text-[10px] bg-white border-dashed"
                  }
                >
                  {teacher.balance.toLocaleString()}
                </Badge>
              </TableCell>
              <TableCell className="text-right pr-6 py-4">
                <Link
                  href={`/staff/salary/record?userId=${teacher.id}&month=${month}&year=${year}&amount=${teacher.balance}`}
                >
                  <Button
                    size="sm"
                    className="h-9 px-5 text-[11px] font-black uppercase tracking-tighter shadow-md hover:shadow-primary/20 active:scale-[0.95] transition-all bg-primary/95"
                    disabled={teacher.balance <= 0}
                  >
                    Authorize Payout
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      </div>
    </div>
  );
}
