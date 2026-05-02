import { UserLayout } from "@/components/user-layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  const navigation = [
    { title: "schedule", url: "/teacher" },
    { title: "salary", url: "/teacher/salary" },
  ];

  return <UserLayout navigation={navigation}>{children}</UserLayout>;
}
