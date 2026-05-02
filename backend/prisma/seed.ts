import "dotenv/config";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";

type SeedUserSpec = {
  email: string;
  name: string;
};

const DEFAULT_PASSWORD = "password123";

async function createUser(user: SeedUserSpec, roleId: string) {
  const ak = await auth.api.signUpEmail({
    body: {
      name: user.name,
      email: user.email,
      password: DEFAULT_PASSWORD,
    },
    headers: new Headers({ "User-Agent": "Prisma-Seed" }),
  });

  // Assign role to the user after creation
  await prisma.user.update({
    where: { id: ak.user.id },
    data: { roleId },
  });

  return ak.user;
}

(async () => {
  const [managerRole, teacherRole, studentRole] = await Promise.all([
    await prisma.role.create({ data: { name: "manager", permission: "" } }),
    await prisma.role.create({ data: { name: "teacher", permission: "" } }),
    await prisma.role.create({ data: { name: "student", permission: "" } }),
  ]);

  const manager = await createUser(
    {
      name: "Manager User",
      email: "manager@wabi.com",
    },
    managerRole.id,
  );
  console.log("manager seed success");
  const teacher = await createUser(
    {
      name: "Teacher User",
      email: "at.abdelkerim@gmail.com",
    },
    teacherRole.id,
  );
  console.log("teacher seed success");
  const student = await createUser(
    {
      name: "Student User",
      email: "student@wabi.com",
    },
    studentRole.id,
  );
  console.log("student seed success");

  // Create demo data for Rooms and Attendance
  const subject = await prisma.subject.create({
    data: {
      name: "Mathematics",
      description: "Basic Algebra and Geometry",
    },
  });

  const room = await prisma.room.create({
    data: {
      name: "Room 101",
      price: 100,
    },
  });

  const schedule = await prisma.schedule.create({
    data: {
      roomId: room.id,
      day: "MONDAY,WEDNESDAY,FRIDAY",
      startTime: "09:00",
      endTime: "10:30",
    },
  });

  await prisma.subjectOnSchedule.create({
    data: {
      subjectId: subject.id,
      ScheduleId: schedule.id,
    },
  });

  // Assign users to room
  const teacherOnRoom = await prisma.userOnRoom.create({
    data: {
      userId: teacher.id,
      roomId: room.id,
      role: "TEACHER",
    },
  });

  const studentOnRoom = await prisma.userOnRoom.create({
    data: {
      userId: student.id,
      roomId: room.id,
      role: "STUDENT",
    },
  });

  // Create attendance records
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  // Teacher attendance
  await prisma.attendance.createMany({
    data: [
      {
        userOnRoomId: teacherOnRoom.id,
        startAt: new Date(yesterday.setHours(9, 0, 0, 0)),
      },
      {
        userOnRoomId: teacherOnRoom.id,
        startAt: new Date(now.setHours(9, 5, 0, 0)),
      },
    ],
  });

  // Student attendance
  await prisma.attendance.createMany({
    data: [
      {
        userOnRoomId: studentOnRoom.id,
        startAt: new Date(yesterday.setHours(9, 2, 0, 0)),
      },
      {
        userOnRoomId: studentOnRoom.id,
        startAt: new Date(now.setHours(9, 10, 0, 0)),
      },
    ],
  });

  console.log("Room and Attendance seed success");
})()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
