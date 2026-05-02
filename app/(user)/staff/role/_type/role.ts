import { statement } from "@/backend/lib/permission";

export type Resource = keyof typeof statement;
export type Action = (typeof statement)[Resource][number];

export interface RolePermission {
  [resource: string]: string[];
}

export interface OrganizationRole {
  id: string;
  name: string;
  permission: RolePermission;
  createdAt?: Date | string;
  updatedAt?: Date | string | null;
}
