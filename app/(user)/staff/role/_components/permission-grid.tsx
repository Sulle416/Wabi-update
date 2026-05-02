"use client";

import { Shield, Save, X, Edit3, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { statement } from "@/backend/lib/permission";
import { OrganizationRole } from "../_type/role";

interface PermissionGridProps {
  selectedRole: OrganizationRole | null;
  isEditing: boolean;
  onEditToggle: (editing: boolean) => void;
  onUpdatePermissions: () => void;
  onTogglePermission: (resource: string, action: string) => void;
  fetchRoles: () => void;
}

export function PermissionGrid({
  selectedRole,
  isEditing,
  onEditToggle,
  onUpdatePermissions,
  onTogglePermission,
  fetchRoles,
}: PermissionGridProps) {
  if (!selectedRole) {
    return (
      <Card className="flex-1 flex flex-col items-center justify-center border-dashed border-2 bg-muted/10 h-full">
        <div className="text-center p-12">
          <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 shadow-inner">
            <Shield className="w-8 h-8 text-muted-foreground opacity-50" />
          </div>
          <h3 className="text-lg font-semibold text-foreground/80">
            Access Control Overview
          </h3>
          <p className="text-muted-foreground max-w-xs mx-auto mt-2 text-sm leading-relaxed">
            Choose a role from the sidebar to modify its permissions and access
            levels across the system.
          </p>
        </div>
      </Card>
    );
  }

  const hasPermission = (resource: string, action: string) => {
    const permissions = selectedRole.permission || {};
    return permissions[resource]?.includes(action) || false;
  };

  return (
    <div className=" flex flex-col border rounded-xl overflow-auto animate-in zoom-in-95 duration-200 ">
      <div className="flex flex-row items-center justify-between border-b p-2 bg-muted/20">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Shield className="w-5 h-5 text-primary" />
            {selectedRole.name} Permissions
          </CardTitle>
          <CardDescription className="text-sm">
            Configure system-wide access for users assigned this role.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onEditToggle(false);
                  fetchRoles();
                }}
                className="h-9 px-4 h-9"
              >
                <X className="w-4 h-4 mr-2" />
                Discard
              </Button>
              <Button
                size="sm"
                onClick={onUpdatePermissions}
                className="bg-primary hover:bg-primary/90 h-9 px-4"
              >
                <Save className="w-4 h-4 mr-2" />
                Commit Changes
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEditToggle(true)}
              className="h-9 px-4"
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Tune Permissions
            </Button>
          )}
        </div>
      </div>
      <div className="p-0 flex-1">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b/50">
              <TableHead className="w-[280px] font-bold text-foreground py-4">
                Module / Entity
              </TableHead>
              {["create", "read", "update", "delete"].map((action) => (
                <TableHead
                  key={action}
                  className="text-center font-bold text-foreground capitalize py-4"
                >
                  {action}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(statement).map(([resource, actions]) => (
              <TableRow
                key={resource}
                className="group transition-colors hover:bg-muted/30"
              >
                <TableCell className="font-medium">
                  <div className="flex flex-col py-1">
                    <span className="capitalize font-semibold text-foreground/90 leading-tight">
                      {resource.replace(/([A-Z])/g, " $1").trim()}
                    </span>
                    <span className="text-[11px] text-muted-foreground font-normal leading-relaxed">
                      Control interactions for {resource} data
                    </span>
                  </div>
                </TableCell>
                {["create", "read", "update", "delete"].map((action) => {
                  const isSupported = (actions as readonly string[]).includes(
                    action
                  );
                  return (
                    <TableCell key={action} className="text-center">
                      {isSupported ? (
                        <div className="flex justify-center py-2">
                          <Checkbox
                            disabled={!isEditing}
                            checked={hasPermission(resource, action)}
                            onCheckedChange={() =>
                              onTogglePermission(resource, action)
                            }
                            className={cn(
                              "w-5 h-5 transition-all outline-none",
                              isEditing
                                ? "cursor-pointer"
                                : "cursor-default opacity-80"
                            )}
                          />
                        </div>
                      ) : (
                        <span className="text-muted-foreground/10">—</span>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {!isEditing && (
        <div className="p-4 bg-muted/20 border-t flex items-center justify-between">
          <div className="flex gap-2 items-center text-[12px] text-muted-foreground/80 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Operational Mode: View-Only</span>
          </div>
          <span className="text-[10px] text-muted-foreground/50 italic">
            Modified{" "}
            {new Date(
              selectedRole.updatedAt ?? selectedRole.createdAt ?? new Date()
            ).toLocaleDateString()}
          </span>
        </div>
      )}
    </div>
  );
}
