"use client";

import { useParams } from "next/navigation";
import AttendanceView from "@/components/attendance/AttendanceView";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function StudentAttendancePage() {
  const params = useParams<{ roomId: string; userId: string }>();
  const roomId = params?.roomId ?? "";
  const userId = params?.userId ?? "";

  if (!roomId || !userId) return null;

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          asChild
        >
          <Link href={`/staff/rooms`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Rooms
          </Link>
        </Button>
      </div>

      <AttendanceView roomId={roomId} userId={userId} />
    </div>
  );
}
