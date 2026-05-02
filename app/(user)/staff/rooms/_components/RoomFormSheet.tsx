"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRoomStore, type Room } from "../_store/roomStore";
import { useUserStore } from "../../users/_store/userStore";
import { useSubjectStore } from "../_store/subjectStore";
import { roomSchema, type RoomFormData } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { useEffect } from "react";
import { Plus, Trash2, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface RoomFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  room?: Room | null;
}

export function RoomFormSheet({
  open,
  onOpenChange,
  room,
}: RoomFormSheetProps) {
  const addRoom = useRoomStore((state) => state.addRoom);
  const updateRoom = useRoomStore((state) => state.updateRoom);

  const users = useUserStore((state) => state.users);
  const fetchUsers = useUserStore((state) => state.fetchUsers);

  const subjects = useSubjectStore((state) => state.subjects);
  const fetchSubjects = useSubjectStore((state) => state.fetchSubjects);

  useEffect(() => {
    if (open) {
      if (users.length === 0) fetchUsers();
      if (subjects.length === 0) fetchSubjects();
    }
  }, [open, users.length, fetchUsers, subjects.length, fetchSubjects]);

  const teachers = users.filter((u) => u.role?.name === "teacher");
  const students = users.filter((u) => u.role?.name === "student");

  const form = useForm<RoomFormData>({
    resolver: zodResolver(roomSchema) as never,
    defaultValues: {
      name: "",
      price: 0,
      schedules: [],
      teachers: [],
      students: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "schedules",
  });

  useEffect(() => {
    if (open) {
      if (room) {
        form.reset({
          name: room.name,
          price: room.price || 0,
          schedules: room.schedules || [],
          teachers: room.teacherIds || [],
          students: room.studentIds || [],
        });
      } else {
        form.reset({
          name: "",
          price: 0,
          schedules: [
            {
              day: "MONDAY",
              startTime: "09:00",
              endTime: "10:00",
              subjectId: "",
            },
          ], // Start with one empty schedule
          teachers: [],
          students: [],
        });
      }
    }
  }, [open, room, form]);

  const onSubmit = async (data: RoomFormData) => {
    try {
      if (room) {
        await updateRoom(room.id, data as unknown as Partial<Room>);
      } else {
        await addRoom(data as unknown as Partial<Room>);
      }
      onOpenChange(false);
      form.reset();
    } catch (error) {
      // Error handled in store
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="p-2 sm:max-w-[700px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{room ? "Edit Room" : "Add New Room"}</SheetTitle>
          <SheetDescription>
            {room
              ? "Update room details, schedule, and participants"
              : "Create a new classroom room"}
          </SheetDescription>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-medium">Basic Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Room Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Mathematics 101" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Registration Price (ETB)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0.00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">
                  Schedule <span className="text-red-500">*</span>
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    append({
                      day: "MONDAY",
                      startTime: "09:00",
                      endTime: "10:00",
                      subjectId: "",
                    })
                  }
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Time
                </Button>
              </div>

              <div className="space-y-3">
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex flex-col sm:flex-row gap-2 items-start sm:items-end border p-3 rounded-md bg-muted/20"
                  >
                    <FormField
                      control={form.control}
                      name={`schedules.${index}.day`}
                      render={({ field }) => (
                        <FormItem className="w-full sm:w-48">
                          <FormLabel className="text-xs font-bold">
                            Days
                          </FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  role="combobox"
                                  className={cn(
                                    "w-full justify-between h-10 px-3 font-normal",
                                    !field.value && "text-muted-foreground",
                                  )}
                                >
                                  <div className="flex gap-1 flex-wrap overflow-hidden max-w-[120px]">
                                    {field.value
                                      ? field.value
                                          .split(",")
                                          .map((d: string) => (
                                            <Badge
                                              key={d}
                                              variant="secondary"
                                              className="text-[10px] px-1 py-0"
                                            >
                                              {d.substring(0, 3)}
                                            </Badge>
                                          ))
                                      : "Select days"}
                                  </div>
                                  <Plus className="ml-2 h-3 w-3 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-48 p-0" align="start">
                              <Command>
                                <CommandGroup>
                                  {[
                                    "MONDAY",
                                    "TUESDAY",
                                    "WEDNESDAY",
                                    "THURSDAY",
                                    "FRIDAY",
                                    "SATURDAY",
                                    "SUNDAY",
                                  ].map((day) => {
                                    const selectedDays = field.value
                                      ? field.value.split(",")
                                      : [];
                                    const isSelected =
                                      selectedDays.includes(day);

                                    return (
                                      <CommandItem
                                        key={day}
                                        onSelect={() => {
                                          const newDays = isSelected
                                            ? selectedDays.filter(
                                                (d: string) => d !== day,
                                              )
                                            : [...selectedDays, day];
                                          field.onChange(newDays.join(","));
                                        }}
                                        className="cursor-pointer"
                                      >
                                        <div
                                          className={cn(
                                            "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                            isSelected
                                              ? "bg-primary text-primary-foreground"
                                              : "opacity-50 [&_svg]:invisible",
                                          )}
                                        >
                                          <Check className="h-3 w-3" />
                                        </div>
                                        <span className="text-xs font-medium">
                                          {day.charAt(0) +
                                            day.slice(1).toLowerCase()}
                                        </span>
                                      </CommandItem>
                                    );
                                  })}
                                </CommandGroup>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`schedules.${index}.startTime`}
                      render={({ field }) => (
                        <FormItem className="w-full sm:w-24">
                          <FormLabel className="text-xs">Start</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`schedules.${index}.endTime`}
                      render={({ field }) => (
                        <FormItem className="w-full sm:w-24">
                          <FormLabel className="text-xs">End</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`schedules.${index}.subjectId`}
                      render={({ field }) => (
                        <FormItem className="w-full sm:flex-1">
                          <FormLabel className="text-xs">Subject</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  role="combobox"
                                  className={cn(
                                    "w-full justify-between px-3 h-10 font-normal",
                                    !field.value && "text-muted-foreground",
                                  )}
                                >
                                  <div className="flex gap-1 flex-wrap overflow-hidden max-w-[120px] h-6 items-center">
                                    {field.value
                                      ? field.value
                                          .split(",")
                                          .filter(Boolean)
                                          .map((id: string) => {
                                            const sub = subjects.find(
                                              (s) => s.id === id,
                                            );
                                            return sub ? (
                                              <Badge
                                                key={id}
                                                variant="secondary"
                                                className="text-[10px] px-1 py-0 truncate max-w-[80px]"
                                              >
                                                {sub.name}
                                              </Badge>
                                            ) : null;
                                          })
                                      : "Select subjects"}
                                  </div>
                                  <Plus className="ml-2 h-3 w-3 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-[250px] p-0"
                              align="start"
                            >
                              <Command>
                                <CommandInput placeholder="Search subjects..." />
                                <CommandList>
                                  <CommandEmpty>
                                    No subjects found.
                                  </CommandEmpty>
                                  <CommandGroup className="max-h-[200px] overflow-auto">
                                    {subjects.map((subject) => {
                                      const selectedSubjects = field.value
                                        ? field.value.split(",").filter(Boolean)
                                        : [];
                                      const isSelected =
                                        selectedSubjects.includes(subject.id);
                                      return (
                                        <CommandItem
                                          key={subject.id}
                                          value={subject.name}
                                          onSelect={() => {
                                            const newSubjects = isSelected
                                              ? selectedSubjects.filter(
                                                  (d: string) =>
                                                    d !== subject.id,
                                                )
                                              : [
                                                  ...selectedSubjects,
                                                  subject.id,
                                                ];
                                            field.onChange(
                                              newSubjects.join(","),
                                            );
                                          }}
                                          className="cursor-pointer"
                                        >
                                          <div
                                            className={cn(
                                              "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary shrink-0",
                                              isSelected
                                                ? "bg-primary text-primary-foreground"
                                                : "opacity-50 [&_svg]:invisible",
                                            )}
                                          >
                                            <Check className="h-3 w-3" />
                                          </div>
                                          <span className="text-xs font-medium">
                                            {subject.name}
                                          </span>
                                        </CommandItem>
                                      );
                                    })}
                                  </CommandGroup>
                                </CommandList>
                              </Command>
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive mt-auto"
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {fields.length === 0 && (
                <p className="text-sm text-destructive text-center py-2">
                  At least one schedule is required.
                </p>
              )}
              {form.formState.errors.schedules &&
                typeof form.formState.errors.schedules.message === "string" && (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.schedules.message}
                  </p>
                )}
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Participants</h3>

              <FormField
                control={form.control}
                name="teachers"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Teachers</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between",
                              !field.value?.length && "text-muted-foreground",
                            )}
                          >
                            {field.value?.length
                              ? `${field.value.length} teacher(s) selected`
                              : "Select teachers"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-[400px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search teachers..." />
                          <CommandList>
                            <CommandEmpty>No teachers found.</CommandEmpty>
                            <CommandGroup className="max-h-[200px] overflow-auto">
                              {teachers.map((teacher) => (
                                <CommandItem
                                  value={teacher.name}
                                  key={teacher.id}
                                  onSelect={() => {
                                    const current = field.value || [];
                                    const isSelected = current.includes(
                                      teacher.id,
                                    );
                                    if (isSelected) {
                                      field.onChange(
                                        current.filter(
                                          (id) => id !== teacher.id,
                                        ),
                                      );
                                    } else {
                                      field.onChange([...current, teacher.id]);
                                    }
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      field.value?.includes(teacher.id)
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {teacher.name}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {field.value?.map((teacherId) => {
                        const teacher = teachers.find(
                          (t) => t.id === teacherId,
                        );
                        return teacher ? (
                          <Badge
                            key={teacherId}
                            variant="secondary"
                            className="flex items-center gap-1"
                          >
                            {teacher.name}
                            <button
                              type="button"
                              onClick={() =>
                                field.onChange(
                                  field.value?.filter((id) => id !== teacherId),
                                )
                              }
                              className="ml-1 hover:text-destructive"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </Badge>
                        ) : null;
                      })}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="students"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Students</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between",
                              !field.value?.length && "text-muted-foreground",
                            )}
                          >
                            {field.value?.length
                              ? `${field.value.length} student(s) selected`
                              : "Select students"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-[400px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search students..." />
                          <CommandList>
                            <CommandEmpty>No students found.</CommandEmpty>
                            <CommandGroup className="max-h-[200px] overflow-auto">
                              {students.map((student) => (
                                <CommandItem
                                  value={student.name}
                                  key={student.id}
                                  onSelect={() => {
                                    const current = field.value || [];
                                    const isSelected = current.includes(
                                      student.id,
                                    );
                                    if (isSelected) {
                                      field.onChange(
                                        current.filter(
                                          (id) => id !== student.id,
                                        ),
                                      );
                                    } else {
                                      field.onChange([...current, student.id]);
                                    }
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      field.value?.includes(student.id)
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {student.name}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {field.value?.map((studentId) => {
                        const student = students.find(
                          (s) => s.id === studentId,
                        );
                        return student ? (
                          <Badge
                            key={studentId}
                            variant="secondary"
                            className="flex items-center gap-1"
                          >
                            {student.name}
                            <button
                              type="button"
                              onClick={() =>
                                field.onChange(
                                  field.value?.filter((id) => id !== studentId),
                                )
                              }
                              className="ml-1 hover:text-destructive"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </Badge>
                        ) : null;
                      })}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-primary">
                {room ? "Update Room" : "Add Room"}
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
