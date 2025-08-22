import React, { useEffect } from "react";
import { SignIn, useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

export default function SignInRedirect() {
  const { isSignedIn, user } = useUser();
  const nav = useNavigate();

  useEffect(() => {
    if (!isSignedIn || !user) {
      return; 
    }
    const role = user.publicMetadata?.role as string;

    // Check the role and navigate accordingly
    if (role === "manager") {
      nav("/approval");
    } else if (role === "employee") {
      nav("/request");
    } else {
      nav("/forbidden");
    }
  }, [isSignedIn, user, nav]);

  return <SignIn routing="path" path="/sign-in" />;
}