import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { authClient } from "./auth-client";
import { redirect } from "next/navigation";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function checkSession() {
  const { data: session, isPending } = authClient.useSession();
  if(isPending) {
    return {  session: null, isPending };
  }
  if (!session) {
    redirect("/login")
  }
  return { session: session.session, isPending, user: session.user };

}
