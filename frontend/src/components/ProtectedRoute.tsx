import React from "react";
import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

type Props = { allowedRoles: string[]; children: React.ReactNode; };

export default function ProtectedRoute({ allowedRoles, children }: Props) {
  const { isSignedIn, user } = useUser();
  if (!isSignedIn) return <Navigate to="/sign-in" />;
  const role = (user?.publicMetadata as any)?.role ?? "unknown";
  if (!allowedRoles.includes(role)) return <div>403 - Forbidden</div>;
  return <>{children}</>;
}