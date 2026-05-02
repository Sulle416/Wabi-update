"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Book } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserAvater } from "./user-avater";

export function UserLayout({
  children,
  navigation,
}: {
  children: React.ReactNode;
  navigation: { title: string; url: string }[];
}) {
  return (
    <div className="relative h-dvh overflow-hidden bg-background grid program-page-animated">
      <Tabbar navigation={navigation} />
      <div className="overflow-auto">{children}</div>
    </div>
  );
}

export function Tabbar({
  navigation,
}: {
  navigation: { title: string; url: string }[];
}) {
  const pathname = usePathname();

  return (
    <div className="z-50 absolute inset-x-2 md:inset-x-5 max-md:bottom-5 md:top-5 mx-auto w-min p-1 bg-primary/10 backdrop-blur-3xl rounded-full flex gap-2 ">
      {navigation.map((item, i) => {
        const isActive = item.url === pathname;
        return (
          <Button
            key={i + ""}
            variant={isActive ? "default" : "ghost"}
            className={cn(
              "rounded-full max-md:w-20 max-md:h-fit max-md:flex-col max-md:items-center max-md:justify-center max-md:gap-1 max-md:text-xs ",
              isActive
                ? "text-white"
                : "hover:bg-primary/10 text-primary hover:text-primary ",
            )}
            asChild
          >
            <Link href={item.url}>
              <Book />
              {item.title}
            </Link>
          </Button>
        );
      })}
      <UserAvater />
    </div>
  );
}
