"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Attendance from "./attendance";
import Room from "./room";
import Schedules from "./schedules";
import Subject from "./subject";

const tabItems = [
  { value: "rooms", label: "Rooms" },

  { value: "attendance", label: "Attendance" },
];

export default function StudentTabs() {
  return (
    <Tabs defaultValue="subjects" className="w-full">
      <div className="w-full overflow-x-auto overflow-y-hidden pb-1">
        <TabsList className="h-auto w-max min-w-full flex-nowrap justify-start gap-2">
          {tabItems.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="min-w-[140px] flex-none py-2"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="subjects" className="mt-4">
        <Subject />
      </TabsContent>
      <TabsContent value="schedules" className="mt-4">
        <Schedules />
      </TabsContent>
      <TabsContent value="rooms" className="mt-4">
        <Room />
      </TabsContent>
      <TabsContent value="attendance" className="mt-4">
        <Attendance />
      </TabsContent>
    </Tabs>
  );
}
