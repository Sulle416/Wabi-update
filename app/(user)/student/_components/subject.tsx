import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const subjects = [
  "Mathematics",
  "English Language",
  "Physics",
  "Computer Science",
];

export default function Subject() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Subjects</CardTitle>
        <CardDescription>Courses currently assigned to you.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {subjects.map((subject) => (
            <li key={subject} className="rounded-md border px-3 py-2 text-sm">
              {subject}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
