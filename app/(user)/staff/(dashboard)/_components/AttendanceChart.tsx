"use client";

import { Card } from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useAttendanceStore } from "@/app/(user)/staff/_store/attendanceStore";

export function AttendanceChart() {
  const attendance = useAttendanceStore((state) => state.attendance);

  const data = [
    {
      name: "Present",
      value: attendance.filter((a) => a.status === "present").length,
      fill: "var(--chart-3)",
    },
    {
      name: "Absent",
      value: attendance.filter((a) => a.status === "absent").length,
      fill: "var(--chart-4)",
    },
    {
      name: "Late",
      value: attendance.filter((a) => a.status === "late").length,
      fill: "var(--chart-5)",
    },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Attendance Distribution
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: `1px solid var(--border)`,
              borderRadius: "0.625rem",
            }}
            labelStyle={{ color: "var(--foreground)" }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
