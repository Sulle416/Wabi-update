import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { User, LogOut, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export function UserAvater() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/signin");
        },
      },
    });
  };

  if (!mounted) {
    return (
      <Button size={"icon"} variant={"outline"} className="rounded-full" disabled>
        <User className="size-4 opacity-70" />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild id="user-avatar-dropdown-trigger">
        <Button size={"icon"} variant={"outline"} className="rounded-full">
          {isPending ? (
            <Loader2 className="size-4 animate-spin text-muted-foreground" />
          ) : session?.user?.image ? (
            <Avatar className="size-6">
              <AvatarImage src={session.user.image} />
              <AvatarFallback className="text-[10px] uppercase font-black">
                {session.user.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
          ) : (
            <User className="size-4 opacity-70" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-64 border-none shadow-2xl p-1.5 rounded-2xl"
      >
        <DropdownMenuLabel className="font-normal p-4">
          <div className="flex flex-col space-y-1.5">
            <p className="text-sm font-black uppercase tracking-tight italic text-primary leading-none">
              {session?.user?.name || "Technical Account"}
            </p>
            <p className="text-[10px] font-bold leading-none text-muted-foreground uppercase opacity-70">
              {session?.user?.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-primary/5" />
        <DropdownMenuItem
          className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer h-11 rounded-xl px-4 font-bold text-xs uppercase tracking-widest transition-all"
          onClick={handleSignOut}
        >
          <LogOut className="mr-3 size-4 opacity-80" />
          <span>Authorize Sign out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
