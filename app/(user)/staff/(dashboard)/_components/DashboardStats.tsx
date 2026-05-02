"use client";

import { useRoomStore } from "@/app/(user)/staff/rooms/_store/roomStore";
import { useUserStore } from "@/app/(user)/staff/users/_store/userStore";
// import { usePaymentStore } from "@/app/(user)/staff/payments/_store/paymentStore";
import { useAttendanceStore } from "@/app/(user)/staff/_store/attendanceStore";
import { Card } from "@/components/ui/card";
import { Users, Zap, CheckSquare } from "lucide-react";

export function DashboardStats() {
  const rooms = useRoomStore((state) => state.rooms);
  const users = useUserStore((state) => state.users);
  // const payments = usePaymentStore((state) => state.payments);
  const attendance = useAttendanceStore((state) => state.attendance);

  const stats = [
    {
      label: "Total Rooms",
      value: rooms.length,
      icon: Zap,
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      label: "Total Users",
      value: users.length,
      icon: Users,
      color: "bg-purple-500/10 text-purple-500",
    },
    // {
    //   label: "Pending Payments",
    //   value: payments.filter((p) => p.status === "pending").length,
    //   icon: CreditCard,
    //   color: "bg-orange-500/10 text-orange-500",
    // },
    {
      label: "Attendance Records",
      value: attendance.length,
      icon: CheckSquare,
      color: "bg-green-500/10 text-green-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.label} className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-foreground mt-2">
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
