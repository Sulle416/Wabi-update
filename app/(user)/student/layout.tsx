"use client";

import { UserLayout } from "@/components/user-layout";

const navigation = [
  { title: "Dashboard", url: "/student" },
  { title: "Program", url: "/student/program" },
];

export default function StudentLayout({ children }: LayoutProps<"/student">) {
  return <UserLayout navigation={navigation}>{children}</UserLayout>;
}
