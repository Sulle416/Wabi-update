export interface OrganizationUser {
  id: string;
  name: string;
  email: string;
  username?: string | null;
  image?: string | null;
  phoneNumber?: string | null;
  displayUsername?: string | null;
  roleId?: string | null;
  role?: {
    id: string;
    name: string;
    permission: string;
  } | null;
  createdAt: Date | string;
  updatedAt?: Date | string | null;
}

export interface UserInvitation {
  id: string;
  email: string;
  role: string;
  status: "pending" | "accepted" | "rejected" | "canceled";
  expiresAt: Date | string;
  inviterId: string;
}
