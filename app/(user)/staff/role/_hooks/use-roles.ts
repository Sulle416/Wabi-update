"use client";

import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { OrganizationRole, RolePermission } from "../_type/role";

interface RoleResponse {
  success: boolean;
  data?: {
    id: string;
    name: string;
    permission: string;
  }[];
  error?: string;
}

interface SingleRoleResponse {
  success: boolean;
  data?: {
    id: string;
    name: string;
    permission: string;
  };
  error?: string;
}

export function useRoles() {
  const [roles, setRoles] = useState<OrganizationRole[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [selectedRole, setSelectedRole] = useState<OrganizationRole | null>(
    null
  );
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleToDelete, setRoleToDelete] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const fetchRoles = useCallback(async () => {
    setIsPending(true);
    try {
      const response = await fetch("/api/role", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result: RoleResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to fetch roles");
      }

      // Parse permissions from comma-separated string to object format
      const processedRoles = (result.data || []).map((r) => {
        const permission: RolePermission = {};
        if (r.permission) {
          // Split by comma and group by resource
          r.permission.split(",").forEach((item) => {
            const [resource, action] = item.split(":");
            if (resource && action) {
              if (!permission[resource]) {
                permission[resource] = [];
              }
              permission[resource].push(action);
            }
          });
        }
        return {
          ...r,
          permission,
        };
      });
      setRoles(processedRoles);
    } catch (e) {
      toast.error("Failed to load roles: " + (e as Error).message);
    } finally {
      setIsPending(false);
    }
  }, []);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  const handleUpdatePermissions = async () => {
    if (!selectedRole) return;

    try {
      // Convert permission object back to comma-separated string
      const permissionString = Object.entries(selectedRole.permission)
        .flatMap(([resource, actions]) =>
          actions.map((action) => `${resource}:${action}`)
        )
        .join(",");

      const response = await fetch(`/api/role/${selectedRole.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          permission: permissionString,
        }),
      });

      const result: SingleRoleResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update permissions");
      }

      toast.success("Permissions updated successfully");
      fetchRoles();
    } catch (e) {
      toast.error("Failed to update permissions");
    } finally {
      setIsEditing(false);
    }
  };

  const confirmDeleteRole = async (id: string) => {
    try {
      const response = await fetch(`/api/role/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to delete role");
      }

      toast.success("Role deleted successfully");
      if (selectedRole?.id === id) setSelectedRole(null);
      fetchRoles();
    } catch (e) {
      toast.error("Failed to delete role: " + (e as Error).message);
    } finally {
      setRoleToDelete(null);
    }
  };

  const handleTogglePermission = (resource: string, action: string) => {
    if (!isEditing) return;

    setSelectedRole((prev) =>
      prev
        ? {
            ...prev,
            permission: (() => {
              const newPermission = { ...prev.permission };
              const currentActions = newPermission[resource] || [];

              if (currentActions.includes(action)) {
                // Remove action
                const updatedActions = currentActions.filter(
                  (a) => a !== action
                );
                if (updatedActions.length === 0) {
                  delete newPermission[resource];
                } else {
                  newPermission[resource] = updatedActions;
                }
              } else {
                // Add action
                newPermission[resource] = [...currentActions, action];
              }

              return newPermission;
            })(),
          }
        : null
    );
  };

  return {
    roles,
    filteredRoles: roles.filter((r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    isPending,
    selectedRole,
    setSelectedRole,
    isEditing,
    setIsEditing,
    searchQuery,
    setSearchQuery,
    roleToDelete,
    setRoleToDelete,
    fetchRoles,
    handleUpdatePermissions,
    confirmDeleteRole,
    handleTogglePermission,
  };
}
