"use client";

import { useUserStore } from "../_store/userStore";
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
import { Loader2, UserMinus } from "lucide-react";

export function DeleteUserModal() {
  const { userToDelete, setUserToDelete, removeUser } = useUserStore();
  const isDeleting = false;

  const handleConfirm = async () => {
    if (!userToDelete) return;

    try {
      await removeUser(userToDelete.id);
      setUserToDelete(null); // Close modal
    } catch (error) {
      // Error already handled in store
    }
  };

  return (
    <AlertDialog
      open={!!userToDelete}
      onOpenChange={(o) => !o && setUserToDelete(null)}
    >
      <AlertDialogContent className="max-w-[400px]">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
            <UserMinus className="w-8 h-8 text-destructive" />
          </div>

          <AlertDialogHeader className="space-y-3">
            <AlertDialogTitle className="text-xl font-bold text-foreground">
              Delete User?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              This will immediately remove{" "}
              <span className="font-semibold text-foreground underline decoration-destructive/30 decoration-2 underline-offset-2">
                {userToDelete?.name}&apos;s
              </span>{" "}
              user from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="mt-4 w-full p-3 bg-destructive/5 rounded-lg border border-destructive/10 text-xs text-destructive font-semibold uppercase">
            Caution: This action is permanent and non-reversible.
          </div>
        </div>

        <AlertDialogFooter className="flex-col sm:flex-row gap-2">
          <AlertDialogCancel
            onClick={() => setUserToDelete(null)}
            className="flex-1 h-10 font-semibold"
          >
            Back
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={isDeleting}
            className="flex-1 h-10 font-bold"
          >
            {isDeleting && <Loader2 className="size-4 animate-spin " />}
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
