"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Calculator, CheckCircle2, AlertCircle, UserCheck } from "lucide-react";

interface SalaryStatsProps {
  totalCalculated: number;
  totalPaid: number;
  totalBalance: number;
  staffCount: number;
}

export function SalaryStats({
  totalCalculated,
  totalPaid,
  totalBalance,
  staffCount,
}: SalaryStatsProps) {
  const stats = [
    {
      label: "Projected",
      value: totalCalculated,
      icon: Calculator,
      color: "text-blue-600",
      bgColor: "bg-blue-50/50",
    },
    {
      label: "Paid",
      value: totalPaid,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50/50",
    },
    {
      label: "Balance",
      value: totalBalance,
      icon: AlertCircle,
      color: "text-orange-600",
      bgColor: "bg-orange-50/50",
    },
    {
      label: "Staff count",
      value: staffCount,
      icon: UserCheck,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50/50",
      unit: "Staff",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <Card key={i} className="border-none shadow-sm bg-card/50 backdrop-blur-sm">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                {stat.label}
              </p>
              <p className={`text-2xl font-black ${stat.color}`}>
                {stat.unit ? stat.value : Math.round(stat.value).toLocaleString()}
                {!stat.unit && (
                  <span className="text-[10px] font-bold text-muted-foreground ml-1 uppercase">
                    Etb
                  </span>
                )}
              </p>
            </div>
            <div className={`p-2.5 rounded-xl ${stat.bgColor}`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
