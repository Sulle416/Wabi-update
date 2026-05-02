"use client";

import { Shield, Search, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { OrganizationRole } from "../_type/role";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

interface RoleListProps {
  roles: OrganizationRole[];
  selectedRole: OrganizationRole | null;
  onSelectRole: (role: OrganizationRole) => void;
  onDeleteRole: (roleId: string, roleName: string) => void;
  onAddRole: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isPending: boolean;
}

export function RoleList({
  roles,
  selectedRole,
  onSelectRole,
  onDeleteRole,
  onAddRole,
  searchQuery,
  onSearchChange,
  isPending,
}: RoleListProps) {
  return (
    <div className="overflow-auto flex flex-col bg-card/50 backdrop-blur-sm ">
      <div className="py-3 px-2 border-b grid grid-cols-[1fr_auto] ">
        <InputGroup className="rounded-r-none ">
          <InputGroupAddon>
            <Search className="size-4 text-muted-foreground" />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Search roles..."
            className=""
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </InputGroup>
        <Button onClick={onAddRole} className=" rounded-l-none ">
          <Plus className="size-4 " />
          New Role
        </Button>
      </div>
      {isPending ? (
        <div className="flex flex-col gap-3 p-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-14 rounded-lg bg-muted/50 animate-pulse"
            />
          ))}
        </div>
      ) : roles.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
          <Shield className="w-10 h-10 mb-3 opacity-20" />
          <p className="text-sm">No roles found.</p>
        </div>
      ) : (
        <div className="h-full ">
          {roles.map((r) => (
            <div
              key={r.id}
              onClick={() => onSelectRole(r)}
              className={cn(
                "group flex items-center justify-between p-3.5 cursor-pointer transition-all hover:bg-muted/50",
                selectedRole?.id === r.id
                  ? "bg-primary/5 border-l-4 border-primary rounded-r-xl"
                  : "border-l-4 border-transparent"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center transition-colors",
                    selectedRole?.id === r.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:bg-primary/20"
                  )}
                >
                  <Shield className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{r.name}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                    Organization Role
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteRole(r.id, r.name);
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
      <div className="p-3 border-t text-[10px] text-muted-foreground ">
        {roles.length} available roles
      </div>
    </div>
  );
}
