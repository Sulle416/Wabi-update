"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface CreateRoleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function CreateRoleModal({
  open,
  onOpenChange,
  onSuccess,
}: CreateRoleModalProps) {
  const [newRoleName, setNewRoleName] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleCreateRole = async () => {
    if (!newRoleName.trim()) {
      toast.error("Role name is required");
      return;
    }

    setIsPending(true);
    try {
      const response = await fetch("/api/role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newRoleName,
          permission: "",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to create role");
      }

      toast.success("Role created successfully");
      onOpenChange(false);
      setNewRoleName("");
      onSuccess();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" />
            Define New Access Level
          </DialogTitle>
          <DialogDescription className="text-sm">
            Specify a custom role for your organization structure.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-6">
          <div className="space-y-2">
            <Label htmlFor="role-name" className="text-sm font-semibold">
              Role Designation
            </Label>
            <Input
              id="role-name"
              placeholder="e.g. Content Curator"
              value={newRoleName}
              onChange={(e) => setNewRoleName(e.target.value)}
              className="h-10 border-muted-foreground/20 focus-visible:ring-primary shadow-sm"
            />
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
            className="h-10 px-6"
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreateRole}
            disabled={isPending}
            className="h-10 px-8 bg-primary"
          >
            {isPending ? "Creating..." : "Confirm Role"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
