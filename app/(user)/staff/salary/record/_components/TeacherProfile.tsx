"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { History } from "lucide-react";

export function TeacherProfile({ teacher }: { teacher: any }) {
  if (!teacher) return (
    <Card className="h-full border-dashed flex items-center justify-center p-8 bg-muted/5">
      <div className="text-center space-y-2">
        <div className="bg-muted w-10 h-10 rounded-full flex items-center justify-center mx-auto opacity-50">
          <History className="w-5 h-5" />
        </div>
        <p className="text-xs font-medium text-muted-foreground">Select a teacher to view metrics</p>
      </div>
    </Card>
  );

  return (
    <Card className="h-fit shadow-sm border-primary/10">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-primary">Staff Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
            <AvatarImage src={teacher.image || ""} />
            <AvatarFallback className="bg-primary/5 text-primary">{teacher.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <p className="font-bold truncate text-sm">{teacher.name}</p>
            <p className="text-[11px] text-muted-foreground truncate font-medium">{teacher.email}</p>
          </div>
        </div>
        <Separator className="bg-primary/5" />
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-xs uppercase font-semibold tracking-wider">Activity</span>
            <span className="font-bold text-foreground">{teacher.attendances.length} Sessions</span>
          </div>
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-xs uppercase font-semibold tracking-wider">Gross Earned</span>
            <span className="font-bold text-foreground">{teacher.calculatedSalary.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-muted-foreground">
            <span className="text-xs uppercase font-semibold tracking-wider">Already Paid</span>
            <span className="font-bold text-emerald-600">{teacher.paidSalary.toLocaleString()}</span>
          </div>
          <div className="pt-4 border-t border-dashed flex flex-col gap-1">
            <span className="text-[10px] uppercase font-bold text-primary tracking-widest">Net Payable Balance</span>
            <div className="flex justify-between items-baseline">
              <span className="text-2xl font-black">{teacher.balance.toLocaleString()}</span>
              <span className="text-[10px] font-bold text-muted-foreground">ETB</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
