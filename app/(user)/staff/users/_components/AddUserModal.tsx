"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SelectItem } from "@/components/ui/select";
import { Form } from "@/components/ui/form";
import { Mail, Shield, UserPlus, User, AtSign, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addUserSchema, type AddUserValues } from "../_schema/user";
import { useUserStore } from "../_store/userStore";
import { InputField } from "@/components/ui/input-field";

interface AddUserModalProps {
  onSuccess: () => void;
}

export function AddUserModal({ onSuccess }: AddUserModalProps) {
  const { isAddModalOpen, setIsAddModalOpen, roles, fetchRoles, addUser } =
    useUserStore();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<AddUserValues>({
    resolver: zodResolver(addUserSchema) as never,
    defaultValues: {
      name: "",
      username: "",
      email: "",
      phoneNumber: "",
      role: "",
    },
  });

  // Fetch roles to populate the select
  useEffect(() => {
    if (isAddModalOpen) {
      fetchRoles();
    }
  }, [isAddModalOpen]);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isAddModalOpen) {
      form.reset({
        name: "",
        username: "",
        email: "",
        phoneNumber: "",
        role: "",
      });
    }
  }, [isAddModalOpen, form]);

  const onSubmit = async (values: AddUserValues) => {
    setIsPending(true);
    try {
      await addUser(values);
      onSuccess();
      setIsAddModalOpen(false); // Close modal
    } catch (error) {
      // Error already handled in store
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog
      open={isAddModalOpen}
      onOpenChange={(open) => !open && setIsAddModalOpen(false)}
    >
      <DialogContent className="sm:max-w-[550px]">
        <div className="flex items-center gap-3 border-b pb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <UserPlus className="w-6 h-6 text-primary" />
          </div>
          <div>
            <DialogTitle className="text-xl font-bold">
              Staff Onboarding
            </DialogTitle>
            <DialogDescription>
              Provision a new identity within your organization.
            </DialogDescription>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  control={form.control}
                  name="name"
                  placeholder="John Doe"
                  label="Full Name"
                  startContent={<User className="size-4 " />}
                />

                <InputField
                  control={form.control}
                  name="username"
                  placeholder="johndoe"
                  label="Username"
                  startContent={<AtSign className="size-4 " />}
                />
              </div>

              <InputField
                control={form.control}
                name="email"
                placeholder="john@organization.com"
                label="Professional Email"
                startContent={<Mail className="size-4 " />}
              />
              <InputField
                control={form.control}
                name="phoneNumber"
                placeholder="945467896"
                label="Mobile Number"
                startContent={
                  <>
                    <Phone className="size-4 " />
                    <div className="">+251</div>
                  </>
                }
              />

              <InputField
                control={form.control}
                name="role"
                placeholder="Select a role"
                label="Security Privilege"
                startContent={<Shield className="size-4 " />}
              >
                {roles.map((r) => (
                  <SelectItem
                    key={r.id}
                    value={r.name}
                    className="cursor-pointer"
                  >
                    {r.name}
                  </SelectItem>
                ))}
              </InputField>
            </div>

            <DialogFooter className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsAddModalOpen(false)}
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
                {isPending ? "Syncing..." : "Finalize Addition"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
