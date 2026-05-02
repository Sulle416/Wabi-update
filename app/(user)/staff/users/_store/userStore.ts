import { create } from "zustand";
import { toast } from "sonner";
import { OrganizationUser } from "../_type/user";
import { AddUserValues } from "../_schema/user";

export interface Role {
  id: string;
  name: string;
  permission: string;
}

export interface UpdateUserValues {
  name: string;
  username: string;
  email: string;
  phoneNumber?: string;
  role: string;
}

interface UserState {
  // Data
  users: OrganizationUser[];
  roles: Role[];

  // UI State
  searchQuery: string;
  roleFilter: string;
  isPending: boolean;
  userToEdit: OrganizationUser | null;
  userToDelete: { id: string; name: string } | null;
  isAddModalOpen: boolean;

  // Actions - Data Fetching
  fetchUsers: () => Promise<void>;
  fetchRoles: () => Promise<void>;

  // Actions - CRUD Operations
  addUser: (data: AddUserValues) => Promise<void>;
  updateUser: (userId: string, data: UpdateUserValues) => Promise<void>;
  removeUser: (userId: string) => Promise<void>;

  // Actions - UI State Management
  setSearchQuery: (query: string) => void;
  setRoleFilter: (role: string) => void;
  setUserToEdit: (user: OrganizationUser | null) => void;
  setUserToDelete: (user: { id: string; name: string } | null) => void;
  setIsAddModalOpen: (open: boolean) => void;
  resetFilters: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  // Initial State
  users: [],
  roles: [],
  searchQuery: "",
  roleFilter: "all",
  isPending: false,
  userToEdit: null,
  userToDelete: null,
  isAddModalOpen: false,

  // Fetch Users
  fetchUsers: async () => {
    set({ isPending: true });
    try {
      const response = await fetch(`/api/user`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch users");
      }

      set({ users: data.data, isPending: false });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to load users";
      toast.error(errorMessage);
      set({ isPending: false });
    }
  },

  // Fetch Roles
  fetchRoles: async () => {
    try {
      const response = await fetch("/api/role", {
        method: "GET",
      });
      const data = await response.json();
      
      if (data.success && data.data) {
        set({ roles: data.data });
      }
    } catch (error) {
      console.error("Failed to fetch roles", error);
    }
  },

  // Add User
  addUser: async (data: AddUserValues) => {
    try {
      const response = await fetch("/api/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to add staff member");
      }

      toast.success("Staff member added successfully");
      await get().fetchUsers();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to add staff member";
      toast.error(errorMessage);
      throw error;
    }
  },

  // Update User
  updateUser: async (userId: string, data: UpdateUserValues) => {
    try {
      const response = await fetch(`/api/user/${userId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update user");
      }

      toast.success("User updated successfully");
      await get().fetchUsers();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to update user";
      toast.error(errorMessage);
      throw error;
    }
  },

  // Remove User
  removeUser: async (userId: string) => {
    try {
      const response = await fetch(`/api/user/${userId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to remove user");
      }

      toast.success("User removed successfully");
      await get().fetchUsers();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to remove user";
      toast.error(errorMessage);
      throw error;
    }
  },

  // Set Search Query
  setSearchQuery: (query: string) => set({ searchQuery: query }),

  // Set Role Filter
  setRoleFilter: (role: string) => set({ roleFilter: role }),

  // Set User to Edit
  setUserToEdit: (user: OrganizationUser | null) => {
    set({ userToEdit: user });
  },

  // Set User to Delete
  setUserToDelete: (user: { id: string; name: string } | null) => {
    set({ userToDelete: user });
  },

  // Set Add Modal Open
  setIsAddModalOpen: (open: boolean) => {
    set({ isAddModalOpen: open });
  },

  // Reset Filters
  resetFilters: () => set({ searchQuery: "", roleFilter: "all" }),
}));
