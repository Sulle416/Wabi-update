"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { User, Mail, AtSign, Phone, Shield, UserPen } from "lucide-react";
import { toast } from "sonner";
import { OrganizationUser } from "../_type/user";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useUserStore, UpdateUserValues } from "../_store/userStore";

const editUserSchema = z.object({
  name: z.string().min(2, "Name is too short."),
  username: z.string().min(3, "Username is too short."),
  email: z.string().email("Please provide a legitimate professional email."),
  phoneNumber: z.string().optional(),
  role: z.string().min(1, "A designation must be assigned."),
});

type EditUserValues = z.infer<typeof editUserSchema>;

interface EditUserModalProps {
  onSuccess: () => void;
}

export function EditUserModal({ onSuccess }: EditUserModalProps) {
  const { userToEdit, setUserToEdit, roles, fetchRoles, updateUser } =
    useUserStore();
  const [isPending, setIsPending] = useState(false);

  // Check if modal should be open (userToEdit exists)
  const isOpen = userToEdit !== null;

  const form = useForm<EditUserValues>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      phoneNumber: "",
      role: "",
    },
  });

  useEffect(() => {
    if (userToEdit && userToEdit !== null) {
      form.reset({
        name: userToEdit.name || "",
        username: userToEdit.username || "",
        email: userToEdit.email || "",
        phoneNumber: userToEdit.phoneNumber || "",
        role: userToEdit.role?.name || "",
      });
    }
  }, [userToEdit, form]);

  // Fetch roles
  useEffect(() => {
    if (isOpen) {
      fetchRoles();
    }
  }, [isOpen]);

  const onSubmit = async (values: EditUserValues) => {
    if (!userToEdit) return;

    setIsPending(true);
    try {
      await updateUser(userToEdit.id, values);
      onSuccess();
      setUserToEdit(null); // Close modal
    } catch (error) {
      // Error already handled in store
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && setUserToEdit(null)}
    >
      <DialogContent className="sm:max-w-[550px]">
        <div className="flex items-center gap-3 border-b pb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <UserPen className="w-6 h-6 text-primary" />
          </div>
          <div>
            <DialogTitle className="text-xl font-bold">
              Update Staff Profile
            </DialogTitle>
            <DialogDescription>
              Modify access levels and personal information.
            </DialogDescription>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input className="pl-9" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <AtSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input className="pl-9" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Professional Email</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input className="pl-9" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input className="pl-9" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Security Privilege</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="pl-9 relative">
                          <Shield className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {roles.map((r) => (
                          <SelectItem
                            key={r.id}
                            value={r.name}
                            className="cursor-pointer"
                          >
                            {r.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setUserToEdit(null)}
                disabled={isPending}
                className="flex-1 h-10 font-semibold"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="flex-1 h-10 font-bold"
              >
                {isPending ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
