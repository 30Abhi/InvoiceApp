import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignInRedirect from "./pages/SignInRedirect.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import RequestPage from "./pages/RequestPage.tsx";
import ApprovalPage from "./pages/ApprovalPage.tsx";

export default function App() {
  return (
    <Routes>
      <Route path="/sign-in/*" element={<SignInRedirect />} />
      <Route path="/request" element={
        <ProtectedRoute allowedRoles={["user"]}><RequestPage/></ProtectedRoute>
      } />
      <Route path="/approval" element={
        <ProtectedRoute allowedRoles={["manager"]}><ApprovalPage/></ProtectedRoute>
      } />
      <Route path="/" element={<Navigate to="/sign-in" />} />
    </Routes>
  );
}
