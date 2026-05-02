"use client";

import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { OrganizationUser } from "../_type/user";

export function useUsers() {
  const [users, setUsers] = useState<OrganizationUser[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [roles, setRoles] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedUser, setSelectedUser] = useState<OrganizationUser | null>(
    null
  );

  const fetchUsers = useCallback(async () => {
    setIsPending(true);
    try {
      // Direct API call to backend
      const response = await fetch(
        `/api/user`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch users");
      }

      setUsers(data.data);
    } catch (e: unknown) {
      const errorMessage =
        e instanceof Error ? e.message : "Failed to load users";
      toast.error(errorMessage);
    } finally {
      setIsPending(false);
    }
  }, []);

  const fetchRoles = useCallback(async () => {
    try {
      const response = await fetch("/api/role", {
        method: "GET",
      });
      const data = await response.json();
      
      if (data.success && data.data) {
        setRoles(data.data);
      }
    } catch (err) {
      console.error("Failed to fetch roles", err);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, [fetchUsers, fetchRoles]);

  const removeUser = async (userId: string) => {
    try {
      const result = await fetch(
        `/api/user/${userId}`,
        {
          method: "DELETE",
        }
      );

      const data = await result.json();

      if (!result.ok) {
        throw new Error(data.error || "Failed to remove user");
      }

      toast.success("User removed successfully");
      fetchUsers();
    } catch (e: unknown) {
      const errorMessage =
        e instanceof Error ? e.message : "Failed to remove user";
      toast.error(errorMessage);
    }
  };

  const updateUserRole = async (id: string, role: string) => {
    try {
      const response = await fetch(`/api/user/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update user role");
      }

      toast.success("Role updated successfully");
      fetchUsers();
    } catch (e: unknown) {
      const errorMessage =
        e instanceof Error ? e.message : "Failed to update user role";
      toast.error(errorMessage);
    }
  };

  return {
    users,
    isPending,
    searchQuery,
    setSearchQuery,
    roleFilter,
    setRoleFilter,
    roles,
    selectedUser,
    setSelectedUser,
    removeUser,
    updateUserRole,
    fetchUsers,
  };
}
