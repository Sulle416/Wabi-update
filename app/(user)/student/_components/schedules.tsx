import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const schedules = [
  { day: "Monday", time: "08:00 - 10:00", subject: "Mathematics" },
  { day: "Tuesday", time: "10:00 - 12:00", subject: "English Language" },
  { day: "Wednesday", time: "09:00 - 11:00", subject: "Physics" },
  { day: "Thursday", time: "13:00 - 15:00", subject: "Computer Science" },
];

export default function Schedules() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Class Schedule</CardTitle>
        <CardDescription>Your weekly class timetable.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {schedules.map((schedule) => (
            <div
              key={`${schedule.day}-${schedule.subject}`}
              className="grid grid-cols-1 gap-2 rounded-md border px-3 py-2 text-sm md:grid-cols-3"
            >
              <span className="font-medium">{schedule.day}</span>
              <span className="text-muted-foreground">{schedule.time}</span>
              <span>{schedule.subject}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
