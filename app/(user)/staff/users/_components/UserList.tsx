"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  MoreHorizontal,
  Trash2,
  ShieldCheck,
  Mail,
  Phone,
  Calendar,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OrganizationUser } from "../_type/user";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useUserStore } from "../_store/userStore";

interface UserListProps {
  users: OrganizationUser[];
  isPending: boolean;
}

export function UserList({ users, isPending }: UserListProps) {
  const { setUserToEdit, setUserToDelete } = useUserStore();
  if (isPending) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-16 w-full bg-muted/20 animate-pulse rounded-xl"
          />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-center border-2 border-dashed rounded-3xl bg-muted/5">
        <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mb-4">
          <Mail className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-bold">No users yet</h3>
        <p className="text-muted-foreground max-w-sm mt-2">
          Start building your team by inviting teachers or staff members to your
          organization.
        </p>
      </div>
    );
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[300px] font-semibold text-foreground py-3 pl-4">
              Profile
            </TableHead>
            <TableHead className="font-semibold text-foreground py-3 text-center">
              Designation
            </TableHead>
            <TableHead className="font-semibold text-foreground py-3">
              Communication
            </TableHead>
            <TableHead className="font-semibold text-foreground py-3">
              Onboarding
            </TableHead>
            <TableHead className="w-[100px] text-right pr-4"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow
              key={user.id}
              className="group hover:bg-muted/20 transition-colors border-b"
            >
              <TableCell className="py-3 pl-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage
                      src={user.image || undefined}
                      alt={user.name}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {user.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-foreground leading-none mb-0.5">
                      {user.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      @{user.username || user.email.split("@")[0]}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center py-3">
                <Badge
                  variant="outline"
                  className={cn(
                    "px-3 py-1 font-semibold uppercase tracking-wider text-xs rounded-full",
                    user.role?.name === "admin" || user.role?.name === "owner"
                      ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
                      : "bg-primary/10 text-primary border-primary/20"
                  )}
                >
                  {user.role?.name === "admin" ||
                  user.role?.name === "owner" ? (
                    <ShieldCheck className="w-3 h-3 mr-1 inline" />
                  ) : null}
                  {user.role?.name || "No Role"}
                </Badge>
              </TableCell>
              <TableCell className="py-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Mail className="w-3.5 h-3.5 mr-2 opacity-60" />
                    {user.email}
                  </div>
                  {user.phoneNumber && (
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Phone className="w-3.5 h-3.5 mr-2 opacity-60" />
                      {user.phoneNumber}
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell className="py-3">
                <div className="flex items-center text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5 mr-2 opacity-60" />
                  {format(new Date(user.createdAt), "MMM dd, yyyy")}
                </div>
              </TableCell>
              <TableCell className="text-right pr-4 py-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild id={`user-list-dropdown-trigger-${user.id}`}>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuLabel className="text-xs font-semibold text-muted-foreground px-2 py-1.5">
                      Administrative
                    </DropdownMenuLabel>
                    <DropdownMenuItem
                      className="rounded cursor-pointer focus:bg-primary/10 focus:text-primary py-2"
                      onClick={() => setUserToEdit(user)}
                    >
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Update
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="rounded cursor-pointer text-destructive focus:bg-destructive/10 py-2 font-semibold"
                      onClick={() =>
                        setUserToDelete({
                          id: user.id,
                          name: user.name,
                        })
                      }
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
