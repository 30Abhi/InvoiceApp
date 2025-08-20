import React, { useEffect } from "react";
import { SignIn } from "@clerk/clerk-react";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

export default function SignInRedirect() {
  const { isSignedIn, user } = useUser();
  const nav = useNavigate();

  useEffect(() => {
    const syncAndRoute = async () => {
      if (!isSignedIn || !user) return;
      try {
        const primaryEmail = user.emailAddresses?.[0]?.emailAddress;
        const role = (user.publicMetadata as any)?.role ?? "employee";
        await fetch("/api/auth/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email: primaryEmail, username: user.username, role })
        });
      } catch {}

      const role = (user?.publicMetadata as any)?.role ?? "user";
      if (role === "manager") nav("/approval");
      else nav("/request");
    };
    syncAndRoute();
  }, [isSignedIn, user, nav]);

  return <SignIn routing="path" path="/sign-in" />;
}
