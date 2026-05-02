import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const attendanceData = [
  { subject: "Mathematics", percentage: 92 },
  { subject: "English Language", percentage: 88 },
  { subject: "Physics", percentage: 95 },
  { subject: "Computer Science", percentage: 90 },
];

export default function Attendance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance</CardTitle>
        <CardDescription>Your attendance percentage by subject.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {attendanceData.map((item) => (
            <div key={item.subject} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span>{item.subject}</span>
                <span className="font-medium">{item.percentage}%</span>
              </div>
              <Progress value={item.percentage} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
