"use client";

// import { usePaymentStore } from "@/app/(user)/staff/payments/_store/paymentStore";
import { useAttendanceStore } from "@/app/(user)/staff/_store/attendanceStore";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function RecentActivity() {
  // const payments = usePaymentStore((state) => state.payments);
  const attendance = useAttendanceStore((state) => state.attendance);

  const recentPayments: any[] = []; // payments.slice(0, 3);
  const recentAttendance = attendance.slice(0, 3);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-green-500/20 text-green-700 hover:bg-green-500/20">
            Completed
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-yellow-500/20 text-yellow-700 hover:bg-yellow-500/20">
            Pending
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-red-500/20 text-red-700 hover:bg-red-500/20">
            Failed
          </Badge>
        );
      case "present":
        return (
          <Badge className="bg-green-500/20 text-green-700 hover:bg-green-500/20">
            Present
          </Badge>
        );
      case "absent":
        return (
          <Badge className="bg-red-500/20 text-red-700 hover:bg-red-500/20">
            Absent
          </Badge>
        );
      case "late":
        return (
          <Badge className="bg-orange-500/20 text-orange-700 hover:bg-orange-500/20">
            Late
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recent Payments */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Recent Payments
        </h3>
        <div className="space-y-4">
          {recentPayments.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center justify-between p-3 bg-card rounded-lg"
            >
              <div>
                <p className="font-medium text-foreground">
                  {payment.teacherName}
                </p>
                <p className="text-sm text-muted-foreground">
                  ${payment.amount}
                </p>
              </div>
              {getStatusBadge(payment.status)}
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Attendance */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Recent Attendance
        </h3>
        <div className="space-y-4">
          {recentAttendance.map((record) => (
            <div
              key={record.id}
              className="flex items-center justify-between p-3 bg-card rounded-lg"
            >
              <div>
                <p className="font-medium text-foreground">
                  {record.studentName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {record.roomName}
                </p>
              </div>
              {getStatusBadge(record.status)}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
