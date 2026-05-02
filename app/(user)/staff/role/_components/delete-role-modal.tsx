"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Trash2 } from "lucide-react";

interface DeleteRoleModalProps {
  role: { id: string; name: string } | null;
  onConfirm: (id: string) => void;
  onOpenChange: (open: boolean) => void;
}

export function DeleteRoleModal({
  role,
  onConfirm,
  onOpenChange,
}: DeleteRoleModalProps) {
  return (
    <AlertDialog open={!!role} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-full max-w-[400px]">
        <AlertDialogHeader className="space-y-3">
          <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-1">
            <Trash2 className="w-6 h-6 text-destructive" />
          </div>
          <AlertDialogTitle className="text-xl text-center font-bold">
            Revoke Permission Level?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-sm leading-relaxed text-muted-foreground/80">
            This will permanently decommission the{" "}
            <span className="font-semibold text-foreground underline decoration-destructive/30 decoration-2 underline-offset-4">
              {role?.name}
            </span>{" "}
            role.
            <div className="mt-3 p-3 bg-muted/40 rounded-lg border border-border/50 text-xs italic">
              Warning: Any staff members assigned this role will lose their
              current access immediately.
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-row gap-3 mt-4">
          <AlertDialogCancel
            onClick={() => onOpenChange(false)}
            className="w-full sm:flex-1 h-11 border-muted-foreground/20 hover:bg-muted font-medium transition-all"
          >
            Keep Role
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              if (role) onConfirm(role.id);
            }}
            className="w-full sm:flex-1 h-11 bg-destructive text-destructive-foreground hover:bg-destructive/90 font-bold shadow-lg shadow-destructive/20 border-none transition-all active:scale-95"
          >
            Finalize Removal
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
