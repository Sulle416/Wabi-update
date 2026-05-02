import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const rooms = [
  { name: "Room A1", block: "Science Block", floor: "1st Floor" },
  { name: "Room B2", block: "Main Block", floor: "2nd Floor" },
  { name: "Lab C3", block: "Technology Block", floor: "Ground Floor" },
];

export default function Room() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Assigned Rooms</CardTitle>
        <CardDescription>Classrooms and labs for your lessons.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {rooms.map((room) => (
            <div key={room.name} className="rounded-md border px-3 py-2 text-sm">
              <p className="font-medium">{room.name}</p>
              <p className="text-muted-foreground">
                {room.block} - {room.floor}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
