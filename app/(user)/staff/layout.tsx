"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { StaffLayout } from "@/components/staff-ayout";
import { BarChart3, BookOpen, CreditCard, DoorOpen, ShieldCheck, Users } from "lucide-react";

type SidebarPermissions = Record<string, string[]>;

type NavigationItem = {
  name: string;
  url: string;
  icon: ReactNode;
  permissions?: SidebarPermissions;
};

type NavigationGroup = {
  label: string;
  list: NavigationItem[];
};

const navigation: NavigationGroup[] = [
  {
    label: "analytics",
    list: [
      {
        name: "Dashboard",
        url: "/staff",
        icon: <BarChart3 />,
      },
    ],
  },
  {
    label: "configuration",
    list: [
      {
        name: "Role",
        url: "/staff/role",
        icon: <ShieldCheck />,
        // permissions: { organization: ["update"] },
      },
      {
        name: "Users",
        url: "/staff/users",
        icon: <Users />,
        // permissions: { userOnRoom: ["read"] },
      },
    ],
  },
  {
    label: "monitor",
    list: [
      {
        name: "Subject",
        url: "/staff/subject",
        icon: <BookOpen />,
        // permissions: { subject: ["read"] },
      },
      {
        name: "Rooms",
        url: "/staff/rooms",
        icon: <DoorOpen />,
        // permissions: { room: ["read"] },
      },
      {
        name: "Salary",
        url: "/staff/salary",
        icon: <CreditCard />,
        // permissions: { salary: ["read"] },
      },
    ],
  },
];

function hasRequiredPermissions(
  rolePermissions: SidebarPermissions,
  requiredPermissions: SidebarPermissions,
) {
  return Object.entries(requiredPermissions).every(([resource, actions]) => {
    const grantedActions = rolePermissions[resource] ?? [];
    return actions.every((action) => grantedActions.includes(action));
  });
}

export default function AdminLayout({ children }: LayoutProps<"/staff">) {
  const [rolePermissions, setRolePermissions] = useState<SidebarPermissions>(
    {},
  );
  const [permissionsResolved, setPermissionsResolved] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function resolvePermissions() {
      try {
        const response = await fetch("/api/me/sidebar-permissions", {
          method: "GET",
          credentials: "include",
        });

        const payload = await response.json();
        const permissions = payload?.data?.permissions;

        if (
          !cancelled &&
          permissions &&
          typeof permissions === "object" &&
          !Array.isArray(permissions)
        ) {
          setRolePermissions(permissions as SidebarPermissions);
        }
      } catch {
        if (!cancelled) {
          setRolePermissions({});
        }
      } finally {
        if (!cancelled) {
          setPermissionsResolved(true);
        }
      }
    }

    void resolvePermissions();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredNavigation = useMemo(() => {
    const visible = navigation
      .map((group) => ({
        ...group,
        list: group.list.filter((item) => {
          if (!item.permissions) {
            return true;
          }
          if (!permissionsResolved) {
            return false;
          }
          return hasRequiredPermissions(rolePermissions, item.permissions);
        }),
      }))
      .filter((group) => group.list.length > 0);

    return visible;
  }, [permissionsResolved, rolePermissions]);

  return <StaffLayout navigation={filteredNavigation}>{children}</StaffLayout>;
}
