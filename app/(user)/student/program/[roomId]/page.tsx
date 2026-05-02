"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import AttendanceView from "@/components/attendance/AttendanceView";

export default function StudentRoomAttendancePage() {
  const params = useParams<{ roomId: string }>();
  const roomId = params?.roomId ?? "";

  return (
    <div className="px-6 pt-6 md:px-8 md:pt-8 animate-in fade-in duration-700">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="rounded-xl hover:bg-primary/5"
          >
            <Link href="/student/program">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to My Program
            </Link>
          </Button>
        </div>
      </div>

      <div className="-mt-2 md:-mt-4">
        <AttendanceView roomId={roomId} />
      </div>
    </div>
  );
}
