"use client";

import { useRoomStore, type Room } from "../_store/roomStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Edit2,
  Trash2,
  Video,
  Users,
  Calendar,
  GraduationCap,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface RoomCardsProps {
  onEdit: (room: Room) => void;
  onDelete: (room: Room) => void;
}

export function RoomCards({ onEdit, onDelete }: RoomCardsProps) {
  const rooms = useRoomStore((state) => state.rooms);
  const isLoading = useRoomStore((state) => state.isLoading);
  const updateRoom = useRoomStore((state) => state.updateRoom);

  const handleToggleStatus = (room: Room) => {
    const newStatus = room.status === "active" ? "inactive" : "active";
    updateRoom(room.id, { status: newStatus });
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-64 bg-muted/20 animate-pulse rounded-xl border border-border/50"
          />
        ))}
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <div className="text-center py-20 border-2 border-dashed rounded-3xl bg-muted/5">
        <GraduationCap className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-20" />
        <h3 className="text-xl font-bold">No rooms found</h3>
        <p className="text-muted-foreground mt-2 text-balance max-w-sm mx-auto">
          You haven&apos;t created any classroom rooms yet. Click the &quot;Add
          Room&quot; button to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {rooms.map((room) => (
        <div
          key={room.id}
          className="p-2 border border-border/50 rounded-xl shadow bg-primary/5 group overflow-hidden  "
        >
          <div className=" pb-2 border-b flex gap-5 items-center justify-between ">
            <h3 className="font-bold text-xl tracking-tight transition-colors">
              {room.name}
            </h3>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[10px] font-bold border-primary/20 bg-primary/5">
                {room.price} ETB
              </Badge>
              <Badge
                variant={"ghost"}
                onClick={() => handleToggleStatus(room)}
                className={cn(
                  "items-center justify-center cursor-pointer hover:opacity-80 transition-opacity uppercase text-[10px] font-bold select-none",
                  room.status === "active"
                    ? "bg-green-500/20 text-green-600"
                    : "bg-red-500/20 text-red-600",
                )}
              >
                {room.status}
              </Badge>
            </div>
          </div>

          <div className=" py-2 space-y-3 ">
            {/* Schedule Section */}
            <div className=" rounded-xl border border-border/50 divide-y divide-border/50 bg-muted flex flex-col ">
              {room.schedules?.length ? (
                room.schedules.map((sch, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 transition-colors "
                  >
                    <div className="flex gap-1 flex-wrap min-w-[65px] justify-center">
                      {sch.day.split(",").map((d) => (
                        <div
                          key={d}
                          className="bg-foreground/10 font-black text-[9px] px-1.5 py-0.5 rounded-md"
                        >
                          {d.substring(0, 3)}
                        </div>
                      ))}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-bold truncate uppercase">
                        {sch.subjectName}
                      </div>
                      <div className="text-[9px] text-muted-foreground font-medium">
                        {sch.startTime} - {sch.endTime}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-[10px] text-muted-foreground italic bg-muted/20 p-3 rounded-xl text-center">
                  No schedule defined
                </div>
              )}
              {room.schedules && room.schedules.length > 3 && (
                <div className="text-[9px] text-center text-muted-foreground font-bold uppercase tracking-tighter pt-1 opacity-50">
                  + {room.schedules.length - 3} more sessions
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="text-[9px] font-black uppercase text-muted-foreground tracking-widest px-1 flex items-center gap-1.5">
                <User className="w-3 h-3" /> Teacher
              </div>
              <div className="grid grid-cols-1 bg-muted rounded-xl border divide-y overflow-hidden ">
                {room.members
                  ?.filter((m) => m.role === "TEACHER")
                  .map((member) => (
                    <Link
                      key={member.id}
                      href={`/staff/rooms/${room.id}/${member.id}`}
                      className="flex items-center gap-3 p-2 hover:bg-white dark:hover:bg-card transition-all group/m"
                    >
                      <Avatar className="h-7 w-7 border transition-colors">
                        <AvatarImage src={member.image || undefined} />
                        <AvatarFallback className="bg-secondary text-[10px] font-bold">
                          {member.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-[11px] font-semibold truncate text-muted-foreground group-hover/m:text-foreground">
                        {member.name}
                      </div>
                    </Link>
                  ))}
                {room.enrolled === 0 && (
                  <div className="text-[10px] text-muted-foreground text-center py-4 bg-muted/20 rounded-xl italic font-medium">
                    No teachers assigned
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[9px] font-black uppercase text-muted-foreground tracking-widest px-1 flex items-center gap-1.5">
                <GraduationCap className="w-3 h-3" /> Student
              </div>
              <div className="grid grid-cols-1 bg-muted rounded-xl border divide-y overflow-hidden ">
                {room.members
                  ?.filter((m) => m.role === "STUDENT")
                  .map((member) => (
                    <Link
                      key={member.id}
                      href={`/staff/rooms/${room.id}/${member.id}`}
                      className="flex items-center gap-3 p-2 hover:bg-white dark:hover:bg-card transition-all group/m"
                    >
                      <Avatar className="h-7 w-7 border transition-colors">
                        <AvatarImage src={member.image || undefined} />
                        <AvatarFallback className="bg-secondary text-[10px] font-bold">
                          {member.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-[11px] font-semibold truncate text-muted-foreground group-hover/m:text-foreground">
                        {member.name}
                      </div>
                    </Link>
                  ))}
                {room.enrolled === 0 && (
                  <div className="text-[10px] text-muted-foreground text-center py-4 bg-muted/20 rounded-xl italic font-medium">
                    No learners assigned
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className=" pt-2 flex gap-2 border-t border-border/50 ">
            {room.zoomLink ? (
              <Link href={room.zoomLink} target="_blank" className="flex-1">
                <Button variant="default" className="w-full  rounded-full ">
                  <Video className="w-4 h-4" />
                  Launch Class
                </Button>
              </Link>
            ) : (
              <Button
                disabled
                variant="secondary"
                className="flex-1 h-10 gap-2 font-bold opacity-50"
              >
                <Video className="w-4 h-4" />
                No Link
              </Button>
            )}

            <div className="flex gap-1">
              <Button
                variant="outline"
                size="icon"
                onClick={() => onEdit(room)}
                className="h-10 w-10 rounded-full "
              >
                <Edit2 className="w-4 h-4 " />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onDelete(room)}
                className="h-10 w-10 rounded-full border-destructive/20 "
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
