"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { History } from "lucide-react";

export function AttendanceRegistry({ teacher }: { teacher: any }) {
  if (!teacher) return null;

  return (
    <Card className="shadow-none bg-muted/5 border-dashed">
      <CardHeader>
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <History className="w-4 h-4 text-primary" /> Attendance Registry
        </CardTitle>
        <CardDescription>Breakdown of individual teaching sessions for the selected period.</CardDescription>
      </CardHeader>
      <CardContent>
        {teacher.attendances.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {teacher.attendances.map((att: any) => (
              <div key={att.id} className="text-sm p-4 bg-background border rounded-xl flex flex-col justify-between gap-3 hover:border-primary/20 transition-all group">
                <div className="space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-bold leading-tight truncate">{att.roomName}</p>
                    <Badge variant="secondary" className="font-black text-[10px] h-5 px-1.5 shrink-0">{att.duration}m</Badge>
                  </div>
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase">
                    {new Date(att.startAt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-muted/50">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">Rate</span>
                  <span className="font-bold text-xs">{att.roomPrice.toLocaleString()} ETB</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground">
            <p className="text-sm font-medium">No sessions found for this teacher in the selected period.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
