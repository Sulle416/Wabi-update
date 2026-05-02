"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { UserAvater } from "./user-avater";

export function StaffLayout({
  children,
  navigation,
}: {
  children: React.ReactNode;
  navigation: {
    label: string;
    list: { name: string; url: string; icon: React.ReactNode }[];
  }[];
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider className="h-dvh overflow-hidden has-data-[variant=inset]:bg-primary/5">
      <Sidebar
        variant="inset"
        collapsible="icon"
        className="bg-white dark:bg-sidebar *:bg-transparent"
      >
        <SidebarHeader>
          <div className="flex items-center gap-2 overflow-hidden  ">
            <Image
              alt=""
              src={"/vercel.svg"}
              width={100}
              height={100}
              className="size-8 bg-sidebar-primary/20 rounded "
            />
            <h1 className="relative text-[28px] font-semibold tracking-[-0.01em] text-sidebar-foreground uppercase group-data-[collapsible=icon]:hidden">
              <span className="absolute inset-0 -z-10 text-primary/35 blur-[6px] dark:text-white/30">
                WABI
              </span>
              <span className="absolute inset-0 -z-10 text-primary/20 blur-[18px] dark:text-primary/25">
                WABI
              </span>
              <span className="relative">WABI</span>
            </h1>
          </div>
        </SidebarHeader>

        <SidebarContent>
          {navigation.map((items, i) => (
            <SidebarGroup key={i + ""}>
              <SidebarGroupLabel className="mb-2 px-3 text-[11px] font-black uppercase tracking-[0.16em] text-sidebar-foreground/45 group-data-[collapsible=icon]:hidden">
                {items.label}
              </SidebarGroupLabel>
              <SidebarMenu className="gap-4 ">
                {items.list.map((item) => {
                  const isActive = pathname === item.url;

                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.name}
                        className={cn(
                          "rounded-full data-[active=true]:rounded-l-none data-[active=true]:bg-primary/10 data-[active=true]:text-primary  ",
                          isActive ? "  " : "",
                        )}
                      >
                        <Link href={item.url}>
                          {isActive && (
                            <span className="absolute -inset-2 -left-2 w-2 bg-primary/50 rounded-r-2xl "></span>
                          )}
                          {item.icon}
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>

        <SidebarFooter></SidebarFooter>
      </Sidebar>
      <SidebarInset className="grid h-dvh grid-rows-[auto_minmax(0,1fr)] overflow-hidden md:peer-data-[variant=inset]:!m-0 md:peer-data-[variant=inset]:!rounded-none md:peer-data-[variant=inset]:!shadow-none">
        <header className="flex p-4 shrink-0 items-center gap-2 border-b border-border ">
          <SidebarTrigger className="-ml-1" />
          <div className="flex-1" />
          <ThemeToggle />
          <UserAvater />
        </header>
        <main className="min-h-0 overflow-y-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
